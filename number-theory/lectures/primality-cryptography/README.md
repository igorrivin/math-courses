# Expanded lectures: primality, factoring, RSA, and Bitcoin

Prepared for Igor Rivin's introductory number theory course, following
Chapters 12–13 of *Patterns, Proofs, and Primes*.

- [Lecture 1: Primality testing and factoring](lecture-1-primality-factoring.pdf):
  42 main slides and 3 optional extensions (45 pages).
- [Lecture 2: RSA and Bitcoin proof of work](lecture-2-rsa-bitcoin.pdf):
  44 main slides and 3 optional extensions (47 pages).
- [Presenter notes](presenter-notes.pdf): timing, prerequisites, explanations,
  activity answers, board plans, alternative routes, and references.
- [Editable LaTeX sources](latex-source.zip), also unpacked in [source/](source/).

Students can download both slide PDFs from the
[public course page](https://numbertheoryintro.dimensionreducers.ai/#primality-cryptography-lectures).
Presenter notes and the source archive are kept with this repository package.

Each expanded sequence has a suggested 100-minute allocation, including
calculation breaks and discussion. The notes give two-meeting plans and
a 21-slide, 50-minute selection from each deck. These are planning estimates;
the extra slides allow more explanation and can also be assigned as reading.
The “Further questions” pages are optional. Question and answer pages are
separate. The 16:9 layout, large
type, colors, and shared slide/notes source format match the existing
continued-fraction and finite-field lecture packages.

## Lecture 1

The running example `341` connects Fermat pseudoprimes, Miller–Rabin,
nontrivial square roots of one, and gcd extraction. Jacobi symbols lead to
Solovay–Strassen; a separate example certifies 97 using Lucas's criterion.
Full modular-power and loop traces prepare students for these tests.
Fermat factoring, Pollard p−1, Pollard rho, and one failed elliptic-curve
inverse give distinct factoring ideas, with explanations in the hidden
prime fields, successful and failed gcds, and a hand calculation on 91.

The full Solovay–Strassen half-bound and Lucas proofs are in the expanded
main sequence. A Bayes example explains why a conditional error bound is
different from a posterior probability. Rabin's quarter-bound is explicitly quoted.
The rho birthday estimate is a heuristic; the elliptic-curve example is a
mechanism preview, not a full ECM implementation.

## Lecture 2

The RSA example uses `(n,e,d) = (3233,17,2753)`, with Euclid, back-substitution,
prime-field decryption, and CRT reconstruction shown explicitly. A smaller
key modulo 55 gives a complete round trip students can calculate by hand.
The proof handles every message, with a separate activity on the nonunit
message 61. Dictionary and multiplicative attacks give concrete reasons
why raw RSA needs additional encoding.
Signatures and proof of work have separate roles.

Bitcoin coverage includes the 80-byte header, double SHA-256, required target,
nonce exhaustion, Merkle roots, geometric search, exact genesis verification,
and accumulated work among valid chains. Four-bit and eight-bit models make
target counting and work comparison tangible. The probability examples
cover waiting times, hash rates, and a 95% trial budget, distinguishing
expectation from a guaranteed stopping time. Optional slides cover the
lcm exponent, recovering factors from the totient, and the exact genesis
serialization.

## Presenting and rebuilding

Share the slide PDF and keep presenter notes in a separate window or on
paper. The PDFs work offline. Book Notebooks 8 and 9 are optional demos;
all needed numerical outcomes are already printed in the decks.

From `source/`, run `python3 build.py` with a TeX distribution containing
Beamer and `pdflatex`. The builder verifies slide counts, the 100-minute
main sequences, and both 50-minute selections, rejects TeX layout/reference
warnings, and regenerates the
PDFs and source archive. No network services, external fonts, or image
downloads are required to build or present. These are LaTeX/PDF materials.
