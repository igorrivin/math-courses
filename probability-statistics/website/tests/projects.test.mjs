import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { before, test } from "node:test";

let worker;
before(async () => { ({ default: worker } = await import("../dist/server/index.js")); });

async function get(path) {
  return worker.fetch(new Request(`https://course.example${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} });
}

test("students can reach the complete projects page without authentication", async () => {
  const response = await get("/projects");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<h1>Probability projects<\/h1>/);
  assert.match(html, /href="\/projects" aria-current="page"/);
  assert.equal((html.match(/class="project-choice"/g) ?? []).length, 9);
  assert.equal((html.match(/<details>/g) ?? []).length, 9);
  for (const id of ["choices", "requirements", "grading", "datasets", ..."abcdefghi".split("").map(letter => `project-${letter}`)]) {
    assert.ok(html.includes(`id="${id}"`), `Missing section: ${id}`);
  }
  for (const text of ["Individual work", "proposed rubric totals 100 points", "will confirm deadlines", "10 points", "15 points", "60 points", "chapter.11", "chapter.12"]) {
    assert.ok(html.replace(/<!--.*?-->/g, "").includes(text), `Missing course policy or reading: ${text}`);
  }
  for (const path of ["/", "/assessments"]) {
    const page = await get(path);
    assert.equal(page.status, 200);
    const pageHtml = await page.text();
    assert.ok(pageHtml.includes('href="/projects"'));
    if (path === "/assessments") {
      assert.match(pageHtml, /href="\/assessments" aria-current="page"/);
      assert.doesNotMatch(pageHtml, /href="\/projects" aria-current="page"/);
    }
  }
});

test("project downloads are packaged and dataset references match the checked manifest", async () => {
  const html = await (await get("/projects")).text();
  for (const name of ["probability-project-guide.pdf", "probability-project-rubrics.pdf", "dataset-manifest.json"]) {
    assert.ok(html.includes(`href="/projects/${name}"`));
    const source = await readFile(new URL(`../public/projects/${name}`, import.meta.url));
    const built = await readFile(new URL(`../dist/client/projects/${name}`, import.meta.url));
    assert.deepEqual(built, source, `Missing or stale deployed asset: ${name}`);
    if (name.endsWith(".pdf")) assert.equal(source.subarray(0, 5).toString(), "%PDF-");
  }
  const content = JSON.parse(await readFile(new URL("../content/projects.json", import.meta.url)));
  const manifest = JSON.parse(await readFile(new URL("../public/projects/dataset-manifest.json", import.meta.url)));
  assert.equal(content.datasets.length, 6);
  assert.equal(content.stages.reduce((total, stage) => total + stage.points, 0), 100);
  for (const dataset of content.datasets) {
    const checked = manifest.openml.find(item => Number(item.id) === dataset.openml);
    assert.ok(checked, `Unverified OpenML ID: ${dataset.openml}`);
    assert.equal(Number(checked.version), dataset.version);
    assert.ok(checked.download_verified);
    assert.match(checked.sha256, /^[a-f0-9]{64}$/);
    assert.ok(html.includes(`https://www.openml.org/d/${dataset.openml}`));
    assert.ok(html.includes(`id="data-${dataset.id}"`));
  }
  for (const project of content.projects.filter(item => item.dataset)) {
    assert.ok(content.datasets.some(dataset => dataset.id === project.dataset));
  }
});
