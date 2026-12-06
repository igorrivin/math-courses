import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { after, before, test } from "node:test";
import { createCourseWorker } from "./course-worker.mjs";

let html;

test("opens the public teaching demo and serves its offline bundle and handouts", async () => {
  assert.ok(html.includes('href="/demo"'));
  for (const anchor of ["ford", "pixels"]) assert.ok(html.includes(`href="/demo#${anchor}"`));
  const origin = "https://numbertheoryintro.dimensionreducers.ai";
  const response = await worker.fetch(origin + "/demo", { headers: { Accept: "text/html" } });
  assert.equal(response.status, 200);
  const tour = await response.text();
  for (const id of ["ford", "pixels", "necklaces", "ford-canvas", "pixel-canvas"]) {
    assert.ok(tour.includes(`id="${id}"`), id);
  }
  for (const [path, type, signature] of [
    ["demo-assets/patterns-proofs-and-primes-demo.zip", "application/zip", "504b0304"],
    ["demo-assets/course-overview.pdf", "application/pdf", "25504446"],
    ["demo-assets/necklace-class.pdf", "application/pdf", "25504446"],
  ]) {
    assert.ok(tour.includes(`href="${path}"`));
    const download = await worker.fetch(`${origin}/${path}`);
    assert.equal(download.status, 200);
    assert.equal(download.headers.get("content-type")?.split(";")[0], type);
    const data = Buffer.from(await download.arrayBuffer());
    assert.equal(data.subarray(0, 4).toString("hex"), signature);
    assert.deepEqual(data, await readFile(new URL(`../public/${path}`, import.meta.url)));
  }
});

test("ships twelve illustrated Sage labs and their runnable scripts", async () => {
  assert.match(html, /12 Sage notebooks/);
  const files = await readdir(new URL("../public/", import.meta.url));
  const stems = files.filter(name => /^\d{2}_.*\.ipynb$/.test(name)).sort().map(name => name.slice(0, -6));
  assert.equal(stems.length, 12);
  assert.equal((html.match(/class="notebook-figure"/g) ?? []).length, stems.length);
  for (const stem of stems) {
    const name = `${stem}.ipynb`;
    assert.ok(html.includes(`href="/${name}"`), `Missing download: ${name}`);
    const source = await readFile(new URL(`../public/${name}`, import.meta.url));
    const built = await readFile(new URL(`../dist/client/${name}`, import.meta.url));
    assert.deepEqual(built, source);
    const notebook = JSON.parse(source);
    assert.equal(notebook.metadata.kernelspec.name, "sagemath");
    assert.ok(notebook.cells.some(cell => cell.cell_type === "code"));
    const figure = `notebook-figures/${stem}.png`;
    assert.ok(html.includes(`href="/${figure}"`) && html.includes(`src="/${figure}"`), stem);
    assert.ok(html.includes(`id="sage-${stem.slice(0, 2)}"`));
    const png = await readFile(new URL(`../public/${figure}`, import.meta.url));
    assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    assert.deepEqual(await readFile(new URL(`../dist/client/${figure}`, import.meta.url)), png);
    if (!["01", "03"].includes(stem.slice(0, 2))) {
      assert.ok(html.includes(`href="/${stem}.sage"`));
      assert.deepEqual(await readFile(new URL(`../dist/client/${stem}.sage`, import.meta.url)), await readFile(new URL(`../public/${stem}.sage`, import.meta.url)));
    }
  }
  assert.ok(!files.some(name => /instructor|solutions|\.tex$|\.zip$/i.test(name)));
});

test("explains the exact Pell certificate, parity, and the cattle divisibility condition", () => {
  for (const text of ["The palindromic part", "complete quotient", "Odd period", "649", "180", "206,545", "2,329", "First admissible power", "SageMath kernel"]) {
    assert.ok(html.includes(text), `Missing new course content: ${text}`);
  }
  assert.match(html, /Q<sub>k\+1<\/sub>/);
  assert.match(html, /9,314 divides Z/);
  assert.ok(html.includes('href="/course-packet.pdf#nameddest=section.5.5">Read the complete proof'));
  assert.ok(html.includes('href="/course-packet.pdf#nameddest=section.5.6">Follow the full reduction'));
  assert.match(html, /10\.1080\/00029890\.1998\.12004887/);
});

test("renders a valid inverse certificate and links current and later modular lessons", () => {
  assert.ok(html.includes("5 × (5) + 12 × (-2) = 1"));
  assert.ok(html.includes("5 × 5 ≡ 1 (mod 12)"));
  for (const [destination, linkText] of [
    ["section.4.5", "Read the construction"], ["section.7.4", "Connect interpolation"],
    ["section.4.7", "Prove periodicity"], ["appendix.D", "Explore extension fields"],
    ["section.6.3", "Follow the proof, starting with length 9"],
    ["section.7.1", "Explore multiplicative functions"], ["section.7.3", "Bonus: posets"],
    ["appendix.D", "See Frobenius act"],
  ]) {
    assert.ok(html.includes(`href="/course-packet.pdf#nameddest=${destination}">${linkText}`), linkText);
  }
  assert.match(html, /Lagrange’s interpolation formula/);
  assert.match(html, /The power map is the identity there/);
  assert.match(html, /Frobenius can move the new elements/);
});

const worker = createCourseWorker();
after(() => worker.close());
before(async () => {
  await worker.listen();
  const response = await worker.fetch("https://numbertheoryintro.dimensionreducers.ai/", {
    headers: { Accept: "text/html", "X-Forwarded-Proto": "https" },
  });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  html = await response.text();
});

test("renders the existing course, not the starter preview", () => {
  assert.match(html, /<title>Patterns, Proofs, and Primes<\/title>/);
  for (const id of ["course", "labs", "practice"]) {
    assert.ok(html.includes('id="' + id + '"'));
  }
  assert.equal((html.match(/class="chapter-card /g) ?? []).length, 14);
  assert.match(html, /14 chapters/);
  for (const [number, title] of [
    ["03", "Fractions inside fractions"], ["05", "When the digits repeat"],
    ["06", "A theorem you can rotate"], ["07", "Sums you can undo"], ["14", "Capstone studio"],
  ]) {
    assert.match(html, new RegExp(`<span>${number}</span><p>[^<]*</p><h3>${title}</h3>`));
  }
  for (const [destination, linkText] of [
    ["chapter.11", "Read the illustrated chapter"], ["section.11.7", "Compute Legendre"],
    ["chapter.12", "Primality and factoring"], ["chapter.13", "RSA and Bitcoin"],
  ]) {
    assert.ok(html.includes(`href="/course-packet.pdf#nameddest=${destination}">${linkText}`), linkText);
  }
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Building your site/);
});

test("keeps the original explorations and adds exact Pell and cattle labs", () => {
  assert.equal((html.match(/<article class="lab-card\b/g) ?? []).length, 9);
  for (const id of ["euclid", "fractions", "venus", "modular", "necklaces", "pascal", "primes", "pell", "cattle"]) {
    assert.ok(html.includes('id="' + id + '"'), "Missing lab: " + id);
  }
  assert.match(html, /The alternating trap/);
  assert.match(html, /continued fraction/);
  assert.match(html, /Pell/);
});

test("explains the fixed point, prefix conjugation, and both periodicity criteria", () => {
  assert.match(html, /Linear fractional transformations/);
  assert.match(html, /ad − bc ≠ 0/);
  assert.match(html, /ct² \+ \(d − a\)t − b = 0/);
  assert.match(html, /MNM<sup>−1<\/sup>/);
  assert.match(html, /Lagrange’s theorem/);
  assert.match(html, /Galois’s sharper criterion/);
  assert.match(html, /x &gt; 1 and −1 &lt; x′ &lt; 0/);
  assert.match(html, /bounded integer states and unique reduced predecessors/);
  assert.match(html, /worked examples, exercises, and solutions/);
  assert.ok(html.includes('href="/course-packet.pdf#nameddest=section.5.2">expanded book'));
});

test("preserves the public-facing book link and sharing metadata", () => {
  assert.match(html, /href="\/course-packet\.pdf"/);
  assert.match(html, /Download the expanded course packet/);
  assert.doesNotMatch(html, /68-page/);
  assert.match(html, /https:\/\/numbertheoryintro\.dimensionreducers\.ai\/og\.png/);
  assert.match(html, /summary_large_image/);
});

test("ships a real PDF identical to the built asset", async () => {
  const source = await readFile(new URL("../public/course-packet.pdf", import.meta.url));
  const built = await readFile(new URL("../dist/client/course-packet.pdf", import.meta.url));
  assert.equal(source.subarray(0, 5).toString(), "%PDF-");
  assert.ok(source.length > 500_000);
  assert.deepEqual(built, source);
});

test("links both lecture decks and ships only the student PDFs in their public folder", async () => {
  const folder = "lectures/primality-cryptography";
  const names = ["lecture-1-primality-factoring.pdf", "lecture-2-rsa-bitcoin.pdf"];
  assert.ok(html.includes('id="primality-cryptography-lectures"'));
  // macOS stores extended attributes in ._ sidecars on external drives.
  const assetIgnore = await readFile(new URL("../dist/client/.assetsignore", import.meta.url), "utf8");
  assert.ok(assetIgnore.split(/\r?\n/).includes("**/._*"));
  for (const directory of ["public", "dist/client"]) {
    const files = await readdir(new URL(`../${directory}/${folder}/`, import.meta.url));
    assert.deepEqual(files.filter(name => !name.startsWith("._")).sort(), names);
  }
  for (const name of names) {
    assert.ok(html.includes(`href="/${folder}/${name}"`));
    const source = await readFile(new URL(`../public/${folder}/${name}`, import.meta.url));
    const built = await readFile(new URL(`../dist/client/${folder}/${name}`, import.meta.url));
    assert.equal(source.subarray(0, 5).toString(), "%PDF-");
    assert.deepEqual(built, source);
  }
});

test("keeps the existing Site binding without adding storage", async () => {
  const hosting = JSON.parse(await readFile(new URL("../.openai/hosting.json", import.meta.url), "utf8"));
  assert.equal(hosting.project_id, "appgprj_6a7cbb0e569081919995f0ffb82fc9ba");
  assert.equal(hosting.d1, null);
  assert.equal(hosting.r2, null);
});
