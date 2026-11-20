import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import { resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const site = fileURLToPath(new URL("../", import.meta.url));
const output = resolve(site, process.env.PREVIEW_OUTPUT || "outputs/browser-preview");
const obscura = process.env.OBSCURA_BIN || "obscura";
await mkdir(output, { recursive: true });

function run(command, args, env = {}) {
  return new Promise((resolveRun, reject) => {
    const child = spawn(command, args, {
      cwd: site, env: { ...process.env, ...env }, timeout: 60_000,
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "", stderr = "";
    child.stdout.on("data", data => { stdout += data; });
    child.stderr.on("data", data => { stderr += data; });
    child.on("error", reject);
    child.on("close", code => code === 0 ? resolveRun(stdout) :
      reject(new Error(`${command} exited ${code}: ${stderr || stdout}`)));
  });
}

// Use a free loopback port. No deployment, browser-profile changes, or global
// relaxation of Obscura's private-network policy is needed.
const portProbe = createServer();
await new Promise((accept, reject) => {
  portProbe.once("error", reject);
  portProbe.listen(0, "127.0.0.1", accept);
});
const port = portProbe.address().port;
await new Promise(accept => portProbe.close(accept));
const url = `http://127.0.0.1:${port}/`;
const version = (await run(obscura, ["--version"])).trim();
const server = spawn("npm", ["run", "dev", "--", "--host", "127.0.0.1", "--port", String(port)], {
  cwd: site, detached: true, stdio: ["ignore", "pipe", "pipe"],
});
let serverLog = "", serverError;
server.stdout.on("data", data => { serverLog = (serverLog + data).slice(-100_000); });
server.stderr.on("data", data => { serverLog = (serverLog + data).slice(-100_000); });
server.on("error", error => { serverError = error; });

function stopServer() {
  if (!server.pid) return;
  try { process.kill(-server.pid, "SIGTERM"); }
  catch (error) { if (error.code !== "ESRCH") throw error; }
}
process.once("SIGINT", () => { stopServer(); process.exit(130); });
process.once("SIGTERM", () => { stopServer(); process.exit(143); });

try {
  let ready = false;
  const deadline = Date.now() + 45_000;
  while (Date.now() < deadline) {
    if (serverError) throw serverError;
    if (server.exitCode !== null) throw new Error(`Preview server stopped: ${serverLog}`);
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(1500) });
      if (response.ok && (await response.text()).includes("Chance, Data,")) {
        ready = true;
        break;
      }
    } catch { /* The server may still be starting. */ }
    await delay(200);
  }
  assert.ok(ready, `Local preview did not start at ${url}\n${serverLog}`);

  const views = [
    ["desktop-chapters", 1440, 1000, ".chapter-card:nth-child(11)"],
    ["desktop-callout", 1440, 1000, ".course-cta"],
    ["desktop-note", 1440, 1000, ".foundation-observation"],
    ["mobile-chapters", 390, 844, ".chapter-card:nth-child(11)"],
    ["mobile-callout", 390, 844, ".course-cta"],
    ["mobile-note", 390, 844, ".foundation-observation"],
    ["mobile-menu", 390, 844, ".menu-button"],
  ];
  const captures = [];
  for (const [name, width, height, selector] of views) {
    const expression = `JSON.stringify((() => {
      const target = document.querySelector(${JSON.stringify(selector)});
      if (!target) throw new Error("Missing preview target");
      const styles = [".course-cta", ".foundation-observation", ".model-assumptions"].map(selector => {
        const element = document.querySelector(selector);
        const style = getComputedStyle(element);
        return { selector, borderLeft: style.borderLeftWidth, borderTop: style.borderTopWidth,
          borderColor: style.borderLeftColor, background: style.backgroundColor };
      });
      const result = { title: document.title, chapterCount: document.querySelectorAll(".chapter-card").length,
        viewport: [innerWidth, innerHeight], bodyWidth: document.body.scrollWidth, styles };
      if (${JSON.stringify(name)} === "mobile-menu") {
        result.menuBeforeClick = target.getAttribute("aria-expanded");
        target.click();
      } else {
        window.scrollTo(0, target.getBoundingClientRect().top + scrollY - 96);
      }
      return result;
    })())`;
    const png = resolve(output, `${name}.png`);
    const stdout = await run(obscura, ["--allow-private-network", "fetch", url,
      "--eval", expression, "--screenshot", png], {
      OBSCURA_SHOT_W: String(width), OBSCURA_SHOT_H: String(height),
    });
    const line = stdout.split("\n").find(line => line.startsWith('{"evaluation":'));
    assert.ok(line, `No browser evaluation returned for ${name}: ${stdout}`);
    const capture = JSON.parse(line);
    const state = JSON.parse(capture.evaluation);
    assert.equal(state.chapterCount, 12, name);
    assert.deepEqual(state.viewport, [width, height], name);
    assert.ok(state.bodyWidth <= width + 1, `${name}: horizontal page overflow`);
    for (const style of state.styles) {
      assert.equal(style.borderLeft, "1px", `${name} ${style.selector}`);
      assert.equal(style.borderTop, "1px", `${name} ${style.selector}`);
    }
    captures.push({ name, png, state, captureState: capture.captureState });
    console.log(`Captured ${name} (${width} × ${height})`);
  }
  await writeFile(resolve(output, "report.json"), JSON.stringify({
    verifiedAt: new Date().toISOString(), browser: version, url, captures,
    scope: "DOM, viewport, page overflow, and callout-border checks. Screenshots require visual review; the menu capture includes a real click, not an automated post-click assertion.",
  }, null, 2) + "\n");
  console.log(`Preview captures and report: ${output}`);
} finally {
  stopServer();
  await writeFile(resolve(output, "server.log"), serverLog);
}
