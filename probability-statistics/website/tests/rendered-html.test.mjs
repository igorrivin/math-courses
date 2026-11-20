import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { before, test } from "node:test";

let html;

test("exchangeability lab links to a real Sage notebook and script", async () => {
  for (const text of ['id="exchangeability"', 'href="#exchangeability"', "Same marginal. Different long runs.", "Sequence model", "Uniform [0, 1]", "SageMath kernel", "birthday collisions"]) {
    assert.ok(html.includes(text), `Missing exchangeability content: ${text}`);
  }
  for (const extension of ["ipynb", "sage"]) {
    const name = `05_exchangeability_and_polya_sage.${extension}`;
    assert.ok(html.includes(`href="/${name}"`));
    const source = await readFile(new URL(`../public/${name}`, import.meta.url));
    assert.deepEqual(await readFile(new URL(`../dist/client/${name}`, import.meta.url)), source);
    if (extension === "ipynb") {
      const notebook = JSON.parse(source);
      assert.equal(notebook.metadata.kernelspec.name, "sagemath");
      assert.ok(notebook.cells.some(cell => cell.source.join("").includes("sampling_comparison")));
    }
  }
});
before(async () => {
  const { default: worker } = await import("../dist/server/index.js");
  const response = await worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  html = await response.text();
});

test("server-renders the actual course and all ten labs", () => {
  assert.match(html, /<title>Chance, Data, and Decisions<\/title>/);
  assert.equal((html.match(/<article class="lab-card"/g) ?? []).length, 10);
  for (const text of ["Does the order matter?", "Count each outcome once.", "How many people make a match?", "10 live experiments"]) {
    assert.ok(html.includes(text), `Missing course content: ${text}`);
  }
  assert.doesNotMatch(html, /Your site is taking shape|Building your site|react-loading-skeleton/);
});

test("new labs have addressable sections, labeled controls, and initial model results", () => {
  for (const id of ["counting", "inclusion-exclusion", "birthdays"]) {
    assert.ok(html.includes(`id="${id}"`));
    assert.ok(html.includes(`href="#${id}"`));
  }
  for (const text of ["Available objects n", "Selected objects k", "Set cardinalities", "Event probabilities", "All three", "None", "Days in the model calendar", "First group above 50%", "Simulate 1,000 groups"]) {
    assert.ok(html.includes(text), `Missing accessible control label: ${text}`);
  }
  assert.match(html, /<strong>56<\/strong>/);
  assert.match(html, /<strong>336<\/strong>/);
  assert.match(html, /<strong>512<\/strong>/);
  assert.match(html, /50\.73%/);
  assert.match(html, /5\.86%/);
  assert.match(html, /role="meter"/);
  assert.match(html, /aria-label="Probability of at least one shared birthday"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /Predict the result, then run the experiment\./);
});

test("the twelve-chapter course includes testing and the exchangeability capstone", () => {
  assert.equal((html.match(/<article class="chapter-card /g) ?? []).length, 12);
  for (const text of ["12 chapters", "Exchangeability: when symmetry produces a parameter", "de Finetti", "Pólya", "Random limiting frequencies", "nine exercises", "birthday-collision proof", "Hypothesis testing: calibrating evidence", "Student’s t and chi-square methods", "Twelve exercises", "Fourteen exercises"]) {
    assert.ok(html.includes(text), "Missing course content: " + text);
  }
  assert.doesNotMatch(html, />(?:9|10) chapters</);
  assert.ok(html.includes('class="chapter-card violet capstone"'));
});

test("student-facing downloads are PDFs and do not expose the instructor key", async () => {
  const publicDir = new URL("../public/", import.meta.url);
  for (const name of ["course-packet.pdf", "problem-set-02.pdf", "problem-set-03.pdf"]) {
    assert.ok(html.includes(`href="/${name}"`));
    const bytes = await readFile(new URL(name, publicDir));
    assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
    assert.ok(bytes.length > 20_000);
  }
  const files = await readdir(publicDir);
  assert.ok(!files.some(name => /instructor|solutions|\.tex$|\.zip$/i.test(name)), "Private assignment materials must not be public assets");
});
