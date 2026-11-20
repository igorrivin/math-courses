# Primality, factoring, RSA, and Bitcoin proof of work

Requested by Igor Rivin on November 18, 2026. Two separate chapters extend
the number theory book after quadratic reciprocity, before the appendices.
Existing probability work and the previous number theory additions are retained.

## Teaching content

- Chapter 11, printed pages 86–94: bit length versus magnitude; repeated
  squaring with invariant; Fermat pseudoprimes and Carmichael numbers;
  Solovay–Strassen with a complete elementary half-bound proof; Miller–Rabin
  with prime acceptance proved and Rabin's quarter-bound explicitly quoted;
  Lucas's certificate with proof; a brief statement of the AKS theorem.
- Factoring: Fermat's difference of squares, Pollard p−1 with the exact
  prime-power condition for `lcm(1,...,B)`, Pollard rho with a hidden-orbit
  diagram and clearly labeled birthday heuristic, an exact failed-inverse
  elliptic-curve example modulo 35, and a short congruence-of-squares overview.
- Chapter 12, printed pages 95–100: complete RSA example and correctness
  for all residues; limitations of raw RSA and the distinct role of signatures;
  Bitcoin's 80-byte header, double SHA-256, inclusive target, geometric
  search model, nonce exhaustion, target rules, genesis-header verification,
  and accumulated work among valid chains.
- Sixteen primality/factoring exercises and twelve cryptography exercises;
  solutions on printed pages 145–147. The existing book convention includes
  worked solutions; removing the single solutions input still removes all
  solutions. Assessment keys remain behind the existing website gate.
- Notebooks 8 and 9, both `.sage` sources and generated `.ipynb` downloads.
  The toy mining exercise has an explicit budget and a format clearly
  distinguished from an actual Bitcoin header.
- Course guidance, reference sheets, bibliography, and RSA capstone guidance
  updated. The capstone requires an extension if the new chapters were taught.
- Homepage now lists twelve chapters and nine notebooks, with direct PDF
  chapter links and both new notebook/script pairs. No CSS or dependency
  changes in this task; the earlier approved border cleanup is preserved.

## Sources and scope

Primary references include Solovay–Strassen (1977, with 1978 erratum),
Rabin (1980), Agrawal–Kayal–Saxena (2004), Lenstra (1987), RFC 8017,
the Bitcoin whitepaper, protocol documentation, BIP 340, and Bitcoin Core's
`pow.cpp`, `chain.cpp`, and `kernel/chainparams.cpp` (checked November 18,
2026). Links are in the chapters and Further reading.

The text distinguishes a theorem from a quoted theorem, a bounded factoring
failure from primality, a conditional testing error from a posterior
probability, raw RSA correctness from security, and modeled hash-search work
from a receipt for an actual number of attempts. The elliptic-curve material
explains the mechanism and does not claim to implement the full ECM method.

## Verification

- `python3 scripts/check-primality-cryptography.py`: 501,000 rounds on all
  bases for odd inputs through 1001; 333 composites; 20,099 certificate
  candidates; 750 factoring attempts. Independent sieve/factorization
  oracles, invalid-input cases, exercise answers, and printed-code agreement.
- RSA round trips checked for all 3233 residues, using both private exponents
  2753 and 413. Exact genesis header, hash, target, and chain-work contribution
  checked, alongside the bounded toy search and probability examples.
- Both new `.sage` files and all generated notebook code cells executed in
  standard Python. Native SageMath was unavailable; no native-kernel execution
  is claimed. `scripts/sync-notebooks.py --check` passes.
- Final LaTeX log has no warnings, missing references, overfull/underfull
  boxes, or duplicate destinations. All 716 named destinations from the
  preceding published PDF remain; the final file has 806 destinations.
- New chapters, diagrams, exercises, solutions, and references rendered with
  macOS PDFKit and visually inspected. Fixed a formula macro typo and a
  diagram-label overlap, then rebuilt and re-rendered the affected page.
- Site build and all 29 website tests pass, including instructor-route guards
  and checks that protected assessment PDFs do not enter public assets.
- Obscura CDP preview at 1440×1050 and a true 390×844 mobile viewport:
  twelve chapter cards, nine notebooks, correct chapter links, no horizontal
  overflow or broken images, and successful PDF/notebook downloads.

Canonical file: `number-theory/book/patterns_proofs_primes.pdf`.
It matches the website `public/course-packet.pdf` byte for byte.

- Pages: 166.
- Bytes: 1,213,380.
- SHA-256: `c10d3680f8f79a439e6a2ced0cb95b52f3336c106ec78ad7790b3d61dcb2e909`.
- Chapter destinations: `chapter.11`, `chapter.12`.
- Exercise destinations: `section.11.9`, `section.12.8`.
- New solution destinations: `solutions.11`, `solutions.12`.

## Publication

The existing public Site is `appgprj_6a7cbb0e569081919995f0ffb82fc9ba`,
at https://numbertheoryintro.dimensionreducers.ai. Its source was opened at
`9b51cb11fd718f30f3461647c23f82278cce5ff8` (version 20) in
`/private/tmp/number-theory-crypto-20261118/source/.sites-checkout`.
Only the homepage, website README, existing rendered-HTML tests, final PDF,
and four new notebook/script assets were copied into that checkout.

Published successfully as **version 21** on November 18, 2026.

- Site source commit: `8424d0177bd7f09f78f50a113abd0b134ddae865`.
- Saved version ID:
  `appgprj_6a7cbb0e569081919995f0ffb82fc9ba~appgver_d95d76a1d8348191a684d66d59007217`.
- Deployment ID: `appgdep_6afdb3b1384c819191beb6382302b8bc`.
- Native deployment status: `succeeded`.
- Platform URL: https://patterns-proofs-primes-course.ig-riv.chatgpt.site.
- Public custom domain: https://numbertheoryintro.dimensionreducers.ai.
- Archive: `/private/tmp/number-theory-crypto-20261118/deploy.tar.gz`,
  SHA-256 `a3edbd5ad96efa8d23d159dddd11e94d26f4d903001781f7f58bf646fa1ea306`.

The live custom-domain PDF and all four new `.ipynb`/`.sage` downloads
were fetched and compared byte for byte with the canonical files. The
public homepage shows twelve chapters and nine notebooks. The complete
Obscura desktop/mobile check was repeated against the live custom domain:
no overflow or broken images, correct chapter links, and HTTP 200 for
the PDF and both notebook downloads. The Site checkout is clean at the
published commit. Detailed temporary evidence is in
`/private/tmp/number-theory-crypto-20261118/` (PDF renders, browser reports,
screenshots, and live byte-verification report).

The main course repository's existing uncommitted changes are preserved;
publishing the separate Site source does not imply a main-repository commit/push.
