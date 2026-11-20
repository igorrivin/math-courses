# Primality and cryptography lectures — November 18, 2026

The user chose the existing editable LaTeX/PDF format. The new package is
`number-theory/lectures/primality-cryptography/`, matching the continued-fraction
and finite-field decks' 16:9 dimensions, large type, colors, and shared
slide/notes source convention.

## Materials

| File | Contents |
| --- | --- |
| `lecture-1-primality-factoring.pdf` | 18 core slides, 50 minutes, 7 optional slides |
| `lecture-2-rsa-bitcoin.pdf` | 18 core slides, 50 minutes, 4 optional slides |
| `presenter-notes.pdf` | 13 pages of timing, prerequisites, board plans, explanations, activity answers, alternative routes, and references |
| `latex-source.zip` | Eight editable source/build files plus the package README |

Lecture 1 uses 341 to connect Fermat pseudoprimes, Miller–Rabin, nontrivial
square roots of one, and gcd extraction. It also covers Solovay–Strassen,
Lucas certificates, Fermat factoring, Pollard p−1 and rho, and an exact
failed-inverse example illustrating ECM. The complete Solovay–Strassen and
Lucas proofs are optional; the notes provide an alternative 50-minute route
including the full half-bound proof. Rabin's quarter-bound is explicitly
quoted, and the rho performance argument is explicitly heuristic.

Lecture 2 constructs a small RSA key, proves correctness for every residue
including nonunits, illustrates raw RSA's determinism and multiplicativity,
then develops Bitcoin's header, target search, geometric probability model,
genesis verification, and accumulated work among valid chains. Student
questions and their answers occupy separate slides. Both lectures stop at
the exit questions; subsequent slides are marked “Further questions.”

## Verification

- Two pdflatex passes per target completed without layout, reference, or
  missing-character warnings. Both core routes independently check as
  18 slides and 50 minutes in Python and the notes compiler.
- All 47 slide pages and all 13 notes pages were rendered with PDFKit and
  visually inspected. Pages affected by the final edits were rendered and
  inspected again. Slides measure 960 × 540 PDF points.
- Fresh arithmetic checks covered the displayed Fermat/Miller–Rabin and
  Lucas residues, factoring tables, elliptic-curve discriminant gcd,
  RSA encryption and multiplicative example, every residue modulo 3233
  with both private exponents, the alternative small key, the 95% search
  quantile, and the exact genesis bytes transcribed on the optional slide.
- The ZIP contains exactly the intended nine files and matches their
  source bytes. The builder excludes hidden macOS metadata files.
- The website build and all 30 existing/updated tests passed. The added
  download check verifies both rendered links and exact built PDF copies,
  with only the two student decks in their public directory.
- Obscura/CDP checked the preview and live custom domain at 1440px and
  390px widths: both downloads returned 200, no horizontal overflow or
  failed images appeared, and all twelve chapters and nine notebooks
  remained present. The previously removed accent borders stayed absent.
- Live custom-domain PDF bytes matched the canonical lecture files. The
  166-page book and its public copy remained unchanged.

## Publication

- Public Site: `appgprj_6a7cbb0e569081919995f0ffb82fc9ba` (audience unchanged).
- Student page: https://numbertheoryintro.dimensionreducers.ai/#primality-cryptography-lectures
- Platform URL: https://patterns-proofs-primes-course.ig-riv.chatgpt.site
- Saved/published version: **22**.
- Version ID: `appgprj_6a7cbb0e569081919995f0ffb82fc9ba~appgver_fcb0eb5ec2cc81918863519e54bc8c82`.
- Deployment: `appgdep_6afdbde622c081919270b01788259f1f`, succeeded.
- Pushed Site source commit: `174bb27e6f4a499262c7c4efb444d7c4af0a44c7`.
- Only the two slide PDFs are public; the presenter guide and LaTeX archive
  remain in the repository package.

| Public file | Bytes | SHA-256 |
| --- | ---: | --- |
| Lecture 1 | 184912 | `623ae24f04530e297922c3f3a421bf0a12d085ae3b9699553119d0c70ced6a4b` |
| Lecture 2 | 165636 | `78ec8eccd6f3607214a0ded36c22c8292e6d49fe9f5cc89801f492ee927f47ce` |
| Unchanged book | 1213380 | `c10d3680f8f79a439e6a2ced0cb95b52f3336c106ec78ad7790b3d61dcb2e909` |

The first asset request immediately after publication briefly returned 404;
subsequent requests to both domains returned the final PDF, and all live
byte comparisons and browser checks passed. No second deployment was needed.

## Rebuilding

From the repository root:

```sh
python3 number-theory/lectures/primality-cryptography/source/build.py
```

After editing, copy the two canonical slide PDFs to
`number-theory/website/public/lectures/primality-cryptography/`, then use the
existing Sites source/build/package/publish workflow. Keep the presenter
notes and ZIP outside public assets. Use `--build-dir` to retain TeX logs.

This task published the Site source. It did not commit or push the main
`math-courses` repository; its earlier uncommitted work was preserved.
Temporary renders, browser evidence, and the deployment archive are under
`/private/tmp/number-theory-lectures-20261118/` and are not durable repository
artifacts. No memory files were changed.
