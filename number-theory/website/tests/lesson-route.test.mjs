import assert from "node:assert/strict";
import { test } from "node:test";
import { createCourseWorker } from "./course-worker.mjs";

test("new lesson is reachable, has meaningful server-rendered content, and is linked from home", async (t) => {
  const worker = createCourseWorker();
  t.after(() => worker.close());
  await worker.listen();
  const home = await worker.fetch("/");
  assert.equal(home.status, 200);
  assert.ok((await home.text()).includes('href="/pythagorean-descent"'));

  const response = await worker.fetch("/pythagorean-descent");
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const marker of ["Every primitive Pythagorean triple", "The biquadratic equation", "Cubic descent", "Build a triple. Test the hypotheses."]) {
    assert.ok(html.includes(marker), marker);
  }
  assert.match(html, /<svg[^>]*role="img"/);
  assert.ok((html.match(/<details/g) || []).length >= 8);
  assert.doesNotMatch(html, /NaN|Infinity|codex-preview/);
});
