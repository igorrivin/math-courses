# Probability projects: maintenance record

Recorded 17 November 2026 for `probability-statistics/website` and the `/projects` route. This is development documentation, not student content or a new design system.

## Scope and disposition

The page is an ordinary extension of the established ResourceShell. It presents nine individual projects, the eight-page guide, the three-page rubric, requirements, proposed grading, and six dataset reference entries. The source inspection found no reason to introduce a different palette, font pairing, component system, or imagery. Documentation is complete for this bounded extension; source inspection alone does not establish live deployment.

No PRODUCT.md, DESIGN.md, or design sidecar existed for this surface at inspection. Their absence does not erase the coherent incumbent implementation. The shipped Impeccable documenter instructions explicitly preserve that implementation for ordinary extensions. No global design document or token sidecar was created.

## Existing authority and local behavior

The inspected authority is `app/globals.css`, `app/resources.css`, `app/layout.tsx`, and `app/resource-components.tsx`, relative to the website directory. Local implementation is `app/projects/page.tsx`, `app/projects/projects.css`, and `content/projects.json`.

- The established indigo field, cream ground, violet accent, and ink text remain the palette. The page introduces no replacement token scale.
- Lora remains the heading and introductory-reading face; Geist remains body and navigation, with Geist Mono inherited where the course uses monospaced text. Project headings use the existing serif family: page title 44–76 px, section headings 30–44 px, and choice headings 23–29 px. Reading paragraphs use 1.75 line height.
- ResourceShell retains the home link, course navigation, skip link, active-page indication, and course-book footer. The mobile rule is scoped as `.topbar.resource-topbar`, allowing a taller wrapped header below 600 px.
- The two PDF links lead the page. Nine divided choice rows use native `details`/`summary`; keyboard focus is visible. Section anchors lead to choices, requirements, grading, and datasets.
- Dataset references use two columns and collapse below 600 px. Milestone rows also stack there. The local reading widths and scroll offsets serve this page, not a new site-wide layout rule.

## Content maintenance

Keep `content/projects.json` synchronized with the teaching sources under `probability-statistics/projects/`: `project_guide.tex`, `project_rubrics.tex`, and `dataset-manifest.json`. The generated PDFs and manifest are published under the website's `public/projects/` directory. The guide's README and Makefile describe the source build.

Individual work is confirmed. The proposed marks are 10 for proposal, 15 for checkpoint, 60 for final report, and 15 for oral explanation. Deadlines, number of projects, and their course-grade weights remain instructor decisions. Page limits, presentation length, and the four-week schedule must remain labeled as suggestions until the instructor sets them.

Preserve dataset IDs and versions, original-source links, and retrieval provenance when updating entries. The bicycle project uses UCI `day.csv`, while the reference entry also identifies the hourly OpenML file; the comparison-of-means project uses the authors' penguin CSV because it retains year. A checked file schema is not evidence of independent sampling or representativeness.

## Evidence and limits

This documenter independently inspected the source files named above, the project content, the teaching README/Makefile, and `/private/tmp/probability-publish-20261117/review/checks.json`. The latter records nine choices and six dataset entries at 1440 × 1000 and 390 × 844, including an open disclosure and grading/dataset sections. At those captures, document width equals viewport width; the mobile header is 124 px high and its navigation ends at 107 px. This is saved browser evidence, not a fresh browser run by this documenter.

The publishing agent reported 32 passing production tests. The review screenshots are under `/private/tmp/probability-publish-20261117/review/`. Obscura has known font-loading and sticky-element painting limitations in this review; Chrome was inspected separately before the final header-specificity correction. Treat the corrected source and saved geometry checks as the evidence for that correction, without overstating a final Chrome visual recheck. This documenter did not rerun tests, validate live network targets, deploy, commit, or push.

Pre-existing drift was not canonized or repaired: the homepage and sibling assessment components contain eyebrow/kicker styling and a decorative down-arrow glyph. They are not introduced as rules for the project page. Their existence is recorded only to prevent an incidental system rewrite or their promotion into a new design standard.

Future edits should check the PDF links and displayed page counts, all nine disclosures, section/dataset anchors, readable mobile navigation, visible keyboard focus, and absence of horizontal overflow. Verify live deployment and downloadable bytes separately from local build/test success.

## Publication evidence supplied by the publishing agent

The publishing agent reported a final reviewer disposition of **ship**, with no material fixes, and successful site version 10 deployment from source commit `6109240ce3ba0b787bd834c4b01596cf37f7361f` (project `appgprj_6a7cf72e780c81918568284a9e806531`, deployment `appgdep_6afd0644311081919ae89f590741b4f6`). Its live browser check confirmed nine projects, six dataset references, and no password gate at `https://introproba.dimensionreducers.ai/projects`. The documenter read the supplied machine report, `/private/tmp/probability-publish-20261117/live-checks.json`: the page, both project PDFs, dataset manifest, and course packet returned HTTP 200; all four downloadable files matched their canonical bytes and SHA-256 hashes. These live actions were performed by the publishing agent, not independently rerun by this documenter.
