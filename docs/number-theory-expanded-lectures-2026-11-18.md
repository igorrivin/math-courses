# Expanded primality and cryptography lectures — November 18, 2026

Expanded both existing LaTeX/PDF decks in response to the request for more
explanations, intermediate calculations, and examples. This supersedes the
slide counts and teaching routes in `number-theory-lectures-2026-11-18.md`.
The book and notebooks were not changed in this revision.

## Deliverables and teaching routes

Canonical package: `number-theory/lectures/primality-cryptography/`.

| File | Pages | Contents |
| --- | ---: | --- |
| `lecture-1-primality-factoring.pdf` | 45 | 42 main slides, 3 optional extensions |
| `lecture-2-rsa-bitcoin.pdf` | 47 | 44 main slides, 3 optional extensions |
| `presenter-notes.pdf` | 24 | Route tables, per-slide explanations, activity answers, references |
| `latex-source.zip` | — | Nine editable source and README entries |

Each main sequence has a suggested 100-minute allocation. The notes describe
two-meeting plans and a 21-slide selection totaling 50 minutes from each deck.
Timings are planning estimates, with discussion and calculation breaks.

Lecture 1 adds a complete power calculation and algorithm trace, a Fermat
witness, the CRT explanation of 561, a Jacobi example, a complete
Solovay–Strassen table, a Bayesian interpretation example, the full half-bound
proof, CRT roots of one, a prime Miller–Rabin trace, random-base guidance,
orders and the Lucas proof, close-factor comparisons, successful and failed
Pollard p−1 attempts, the hidden rho cycle, a hand activity on 91, and the
elliptic-curve failure in its two prime fields.

Lecture 2 adds Euclid and back-substitution for the private exponent, a tiny
RSA round trip modulo 55, explicit reductions, prime-field decryption and
CRT reconstruction, numerical nonunit handling, dictionary and multiplicative
attacks, encoding and signature explanations, deterministic hash examples,
a four-bit target, Merkle and chain dependencies, nonce exhaustion, waiting
times, hash rates, a 95% budget, compact-target decoding, and a small
accumulated-work comparison with validity conditions kept explicit.

## Validation

- Built all three PDFs with two `pdflatex` passes per target. No overfull or
  underfull boxes, missing characters, or LaTeX/reference warnings.
- Builder validates the 42/44 main-slide counts, 100-minute totals, and both
  ordered, unique 21-slide selections with 50-minute totals.
- Rendered and inspected every slide at full size; corrected ambiguous
  integer halving, RSA decryption wording, and the inclusive target comparison.
- Reviewed every presenter-note page, tightened the introduction to remove
  an almost-empty page, and updated references to slides moved by expansion.
  Rerendered the changed pages after the final corrections.
- Fresh arithmetic checks covered the power-loop states, SS table, Bayes
  fraction, CRT roots, MR chain, order examples, Fermat trial counts, Pollard
  gcds and hidden residues, Euclid identity, all 55 tiny-RSA messages, CRT
  decryption, dictionary/multiplicative examples, waiting probabilities, work
  totals, and the double-SHA-256 prefixes.
- Source ZIP has nine clean entries with no macOS metadata files.
- Website production build succeeded; all 30 existing tests passed.
- Obscura checked local and live pages at 1440×1050 and a true mobile
  viewport of 390×844: 12 chapters, 9 notebooks, no horizontal overflow or
  failed images, and both lecture downloads returned HTTP 200.
- The live custom-domain PDFs match their final local files byte-for-byte.
  The unchanged book also matches its local source.

## Publication

Student link:
<https://numbertheoryintro.dimensionreducers.ai/#primality-cryptography-lectures>

Published through the existing Sites project without changing its audience
or domain. Only the two student slide PDFs are in the public lecture folder;
the notes and source ZIP remain in the repository package.

- Project: `appgprj_6a7cbb0e569081919995f0ffb82fc9ba`
- Saved version: **23**
- Version ID: `appgprj_6a7cbb0e569081919995f0ffb82fc9ba~appgver_425d7afa85288191931c48331407ab67`
- Source commit: `ffe8806b9954768d4a2ad36f31c204dbb5affdd9`
- Deployment: `appgdep_6afdd73f259c8191aed963c528b88ee4`, succeeded
- Platform URL: <https://patterns-proofs-primes-course.ig-riv.chatgpt.site>

The Sites source commit contains four changed files: the homepage paragraph,
website README, and two slide PDFs. The main course repository remains
uncommitted; its earlier unrelated work was preserved.

## Artifact identity

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| Lecture 1 | 213392 | `5d6719796a4f75113459293ad6e17a4a698a76233025c9ca4dffe2c9d5dd2afb` |
| Lecture 2 | 232084 | `e3be490240c3dc1eab1511bc88d0490437c89fcc2b5d9b6f98baeeab9fce780f` |
| Presenter notes | 327203 | `e00291814241f0b8cf3dd599aacde7104a7d6047fb139cd8df7117c50790016a` |
| Source ZIP | 44794 | `be00eda6c8c195f877827a5aacbdd1529e9dea067c2ff745d38e90360ef14820` |

Temporary build logs, original backups, rendered pages, browser screenshots,
and live comparison results are under
`/private/tmp/number-theory-expanded-20261118/`. Canonical sources and final
artifacts are in the repository package above. Temporary evidence is not a
durable dependency for rebuilding or teaching.
