# Quadratic reciprocity chapter and publication

Published November 17, 2026 (New York time) to the existing public course
site, https://numbertheoryintro.dimensionreducers.ai.

## Content

Chapter 10, “Squares, signs, and reciprocity,” is appended before the
appendices. It occupies printed pages 72–85 in the 147-page PDF. Worked
solutions to all 18 exercises occupy pages 128–130.

- Legendre symbols, Euler's criterion, Gauss's lemma, and both supplements.
- Zolotarev's proof using permutation signs and row/column/CRT grid
  fillings; the label-to-label convention fixes composition order.
- Eisenstein's floor-sum lemma and lattice rectangle, with coprimality,
  oddness, and the exclusion of points on the line made explicit.
- Canonical positive-exponential Gauss sums, twisting and magnitude,
  the exact phase for every odd modulus, and the CRT deduction of
  reciprocity. Gauss's evaluation is proved using Schur's Fourier-matrix
  argument; it is not labeled as Gauss's original proof. The composite
  evaluation is obtained independently of reciprocity to avoid circularity.
- Jacobi symbols, extended laws, the failure of the converse from +1 to
  square, and an algorithm requiring no factorization of either input.
  Its invariant, gcd behavior, termination, and logarithmic number of
  reciprocity rounds are proved. Arithmetic rounds are distinguished
  from bit operations. Euler's criterion supplies a second algorithm
  when the denominator is known to be prime.
- Eighteen exercises and worked solutions, including generalized
  Zolotarev on all residues of an odd modulus, not just the units.
- Notebook 7, generated from its marked `.sage` source by the existing
  notebook synchronization script. It uses Python-compatible code and
  distinguishes numerical complex examples from exact proofs.

The capstone option now requires an extension beyond the chapter. Course
guidance, reference sheets, source READMEs, homepage chapter counts and
download links were updated. No assessment or access-control changes were
included in this publication.

## Sources and outputs

The chapter source is `number-theory/book/chapters/10_quadratic_reciprocity.tex`,
with `reciprocity_gauss_sums.tex`, `reciprocity_jacobi.tex`, and
`reciprocity_exercises.tex` included from it. `reciprocity_solutions.tex`
is included from the existing solutions appendix, preserving the
student-edition option that omits that appendix.

The canonical PDF is `number-theory/book/patterns_proofs_primes.pdf`;
the website mirror is `number-theory/website/public/course-packet.pdf`.
Both are 1,103,238 bytes, SHA256:

`bb3c2f2c7f891adfccd07589433fa4be1f6abbdc8a5db6de08a19b13f2ca7618`

Notebook: `number-theory/book/notebooks/07_quadratic_reciprocity.ipynb`,
10,016 bytes, SHA256:

`36232bcf0b3e4432a7e4b3fda9dba84d402e479e1b461805cb63f201764d2198`

Public destinations:

- `/course-packet.pdf#nameddest=chapter.10`
- `/course-packet.pdf#nameddest=section.10.3` (Zolotarev)
- `/course-packet.pdf#nameddest=section.10.4` (Eisenstein)
- `/course-packet.pdf#nameddest=section.10.5` (Gauss sums)
- `/course-packet.pdf#nameddest=section.10.7` (algorithm)
- `/07_quadratic_reciprocity.ipynb` and `/07_quadratic_reciprocity.sage`

## Verification

- `python3 scripts/check-quadratic-reciprocity.py`: passed 161,805
  small Jacobi comparisons against a separate prime-factor/square-table
  oracle, plus large-integer and invalid-denominator cases. Factoring
  occurs only in the independent oracle, never in the taught algorithm.
- Verified 42 grid/reciprocity pairs, inversion counts, floor partitions,
  balanced residues, generalized Zolotarev, and printed worked examples.
- Numerical illustration checks cover 51 odd Gauss sums and 13 Fourier
  determinants, using independent elimination for the determinant. These
  checks are not substitutes for the proofs in the book.
- The printed Jacobi function and runnable function have identical ASTs.
  The full notebook source executed successfully in standard Python.
  A SageMath executable was not present for a separate native-kernel run.
- `python3 scripts/sync-notebooks.py --check`: passed.
- `latexmk -pdf -quiet -interaction=nonstopmode -halt-on-error main.tex`:
  passed with no final warnings or overfull/underfull boxes.
- Rendered the new chapter, solutions, affected contents and reference
  pages with macOS PDFKit and visually reviewed the PNGs. All 638 old
  named PDF destinations remain; a legacy alias preserves the previous
  unnumbered Further Reading destination.
- Website build and all 29 tests passed, including download byte checks
  and the existing instructor-access tests. `git diff --check` passed.
- Public PDF and notebook returned HTTP 200 and matched the canonical
  files byte-for-byte. The public script returned HTTP 200 and matched
  its source. Obscura confirmed ten chapter cards, the new chapter and
  algorithm links, both notebook downloads, and no desktop page overflow.

## Deployment provenance

- Existing public Site: `appgprj_6a7cbb0e569081919995f0ffb82fc9ba`
- Published version: **19**
- Site source commit: `c99dd28b228635fd0c549d42da964c186f87727d`
- Saved version:
  `appgprj_6a7cbb0e569081919995f0ffb82fc9ba~appgver_752e6887b4a481918f88294f9854e04d`
- Successful deployment: `appgdep_6afd19083cec81918514184b3dcb7dd0`
- Platform URL: https://patterns-proofs-primes-course.ig-riv.chatgpt.site

The Sites source helper opened the existing published source, synchronized
only six selected website files, committed and pushed that Site source,
and packaged the checked build. This is distinct from a commit or push of
the main `math-courses` repository; the book source changes remain in the
working tree alongside the earlier probability work.

## Follow-up: approved accent-border removal

After reviewing three legacy `side-tab` findings, the user authorized
removing the four-pixel left borders from `.course-cta`, `.observation`,
and `.cheb-strip`. Only those three declarations changed in
`number-theory/website/app/globals.css`; their background colors remain.
All three findings are fixed, with no detector suppressions added and no
flagged finding left standing. The CSS detector reported no findings.

The production build and all 29 site tests passed. Obscura reviewed the
rendered panels at 1280px desktop width and, using CDP viewport emulation,
390px phone width. All three computed borders were `0px`, the original
teal/coral backgrounds remained, and neither viewport had horizontal
overflow. The temporary preview and browser servers were stopped.

Published as Site version **20**, with the book and notebook unchanged:

- Site source commit: `9b51cb11fd718f30f3461647c23f82278cce5ff8`
- Saved version:
  `appgprj_6a7cbb0e569081919995f0ffb82fc9ba~appgver_ba2113d4dbe48191872cde4f2e251fed`
- Successful deployment: `appgdep_6afd1b84b4008191b86e9f17c73b9313`

The custom-domain browser check confirmed the removed borders and
retained background colors on every instance of the three classes.
