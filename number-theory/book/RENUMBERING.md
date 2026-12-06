# Renumbering record: December 2026 restructuring

This file records how the numbering of *Patterns, Proofs, and Primes*
changed when two long chapters were split and the capstone moved to the
end. It records the correspondence for readers using the November packet
and for maintainers of the website, lectures and assignments.

- **Old** means the 193-page November 19 packet. Both published PDF copies
  of that edition are preserved at commit `79d8f6f`.
- **New** means the December edition (251 pages in the web edition
  `main.tex`, 253 in the print edition `print.tex`). Numbered chapters
  and sections have the same printed page numbers in both.

The tables were generated from the two builds: PDF bookmark destinations
for chapters and sections, the `.aux` files for labelled equations, and a
source scan (checked against both `.aux` files) for theorems and exercises.

## 1. What changed

| Old | New | Title | Source file (unchanged names) |
|---|---|---|---|
| 1 | 1 | The algorithm hidden in a rectangle | `chapters/01_euclid.tex` |
| 2 | 2 | Every integer has an address | `chapters/02_fta.tex` |
| 3, Sections 3.1–3.5 | 3 | Fractions inside fractions | `chapters/03_continued_fractions.tex` |
| 4 | 4 | Arithmetic on a clock | `chapters/04_modular.tex` |
| 3, Sections 3.6–3.11 | **5** | When the digits repeat (periodic continued fractions and Pell) | `chapters/periodic_pell.tex` (new wrapper), `cf_periodicity.tex`, `cf_pell.tex`, `archimedes_cattle.tex` |
| 5, Sections 5.1–5.7 | **6** | A theorem you can rotate (necklaces, Fermat, Euler) | `chapters/05_necklaces.tex`, `necklaces_euler.tex` |
| 5, Sections 5.8–5.11 | **7** | Sums you can undo (multiplicative functions, Möbius inversion) | `chapters/mobius_inversion.tex` (new wrapper), `arithmetic_functions.tex`, `farey_averages.tex`, `poset_inversion.tex`, `fourier_interpolation.tex` |
| 6 | **8** | The reusable machine | `chapters/06_groups.tex` |
| 7 | **9** | Arithmetic in Pascal's triangle | `chapters/07_binomial.tex` |
| 8 | **10** | How crowded are the primes? | `chapters/08_chebyshev.tex` |
| 10 | **11** | Squares, signs, and reciprocity | `chapters/10_quadratic_reciprocity.tex` and `reciprocity_*.tex` |
| 11 | **12** | Primality and factoring | `chapters/11_primality_factoring.tex`, `factoring_methods.tex`, `primality_exercises.tex` |
| 12 | **13** | Cryptographic applications | `chapters/12_cryptography.tex`, `cryptography_exercises.tex` |
| 9 | **14** | Capstone studio | `chapters/09_capstone.tex` |
| A–F | A–F | Appendices (letters unchanged) | as before, plus `chapters/matrix_determinants.tex` (new Section A.4) |

No file was renamed. The numeric prefixes of the chapter files are now
historical, because `scripts/check-quadratic-reciprocity.py` and
`scripts/check-primality-cryptography.py` read chapter files by name. Both
scripts pass on the restructured tree.

New LaTeX labels: `chap:periodic` (Chapter 5), `chap:mobius` (Chapter 7),
`sec:cf-euclid`, `sec:cf-matrix-engine`, `sec:cf-extended-euclid`,
`sec:infinite-cf`, `sec:typical-digits`, `sec:base-b-periodicity`. No
existing label was renamed or removed.

## 2. Website and lecture link migration

The site links into the packet with `course-packet.pdf#nameddest=NAME`.
The source line numbers below refer to the November edition.

**Old names do not fail safely.** Almost every old name from Chapter 5
onward still exists in the new PDF but points at different material. For
example `section.5.3` used to be "From prime lengths to prime powers" and
is now "Why every quadratic irrational repeats"; `chapter.11` used to be
primality and is now reciprocity. A stale link will open the wrong page
without any error.

| File | Line | Old destination | New destination | Target |
|---|---|---|---|---|
| `website/app/page.tsx` | 159 | `section.3.7` | `section.5.2` | Periodic tails are fixed points |
| `website/app/page.tsx` | 293 | `section.4.5` | `section.4.5` (unchanged) | CRT becomes Lagrange interpolation |
| `website/app/page.tsx` | 293 | `section.5.11` | `section.7.4` | Bonus: interpolation and Fourier inversion |
| `website/app/page.tsx` | 294 | `section.4.7` | `section.4.7` (unchanged) | Fibonacci residues |
| `website/app/page.tsx` | 294, 329 | `appendix.D` | `appendix.D` (unchanged) | Finite fields |
| `website/app/page.tsx` | 327 | `section.5.3` | `section.6.3` | From prime lengths to prime powers |
| `website/app/page.tsx` | 328 | `section.5.8` | `section.7.1` | Multiplicative functions |
| `website/app/page.tsx` | 328 | `section.5.10` | `section.7.3` | Bonus: Möbius inversion on posets |
| `website/app/page.tsx` | 423 | `chapter.10` | `chapter.11` | Quadratic reciprocity |
| `website/app/page.tsx` | 423 | `section.10.7` | `section.11.7` | Compute the symbol without factoring |
| `website/app/page.tsx` | 424 | `chapter.11` | `chapter.12` | Primality and factoring |
| `website/app/page.tsx` | 424 | `chapter.12` | `chapter.13` | Cryptographic applications |
| `website/app/quadratic-labs.tsx` | 28 | `section.3.10` | `section.5.5` | Periodicity meets Pell's equation |
| `website/app/quadratic-labs.tsx` | 46 | `section.3.11` | `section.5.6` | The Cattle of the Sun |
| `website/app/pythagorean-descent/page.tsx` | 33 | `chapter.2` | `chapter.2` (unchanged) | Unique factorization |
| `lectures/primality-cryptography/source/presenter-notes.tex` | 254 | `chapter.11` | `chapter.12` | Primality and factoring |
| `lectures/primality-cryptography/source/presenter-notes.tex` | 256 | `chapter.12` | `chapter.13` | Cryptographic applications |

`website/tests/rendered-html.test.mjs` checks the link text with its
destination and compares the packet in `public/` with the built copy.
The homepage lists all fourteen chapters in book order and gives the
revised exercise counts for reciprocity, primality and cryptography.

The following notes explain how citations and assignments in the November
lecture sources correspond to the revised book.

- `lectures/continued-fractions/source/` (`README.md`,
  `lecture-1-content.tex`, `lecture-2-content.tex`, `presenter-notes.tex`):
  "Chapter 3", "book 3.2" … "book 3.10", "Lemma 3.12", "Theorem 3.13",
  "Theorem 3.17", "Corollary 3.19", "equation (3.3)" … "(3.6)",
  "Exercise 18, 21, 23, 26". Sections 3.2–3.5 keep their numbers. For the
  rest use Sections 3 and 4 below: 3.7 → 5.2, 3.8 → 5.3, 3.9 → 5.4,
  3.10 → 5.5; Lemma 3.12 → Lemma 5.5; Theorem 3.13 → Theorem 5.6;
  Theorem 3.17 → Theorem 5.11; Corollary 3.19 → Corollary 5.13;
  equations (3.3)–(3.6) → (5.2)–(5.5); Exercises 3.18, 3.21, 3.23, 3.26 →
  5.14, 5.5, 5.10, 5.12. Exercise 5.14 now uses $\sqrt7$ where 3.18 used
  $\sqrt3$, and the list in 5.10 changed, so slides that quote those
  exercises need a look, not just a new number.
- `lectures/primality-cryptography/` (`README.md`,
  `source/lecture-1-content.tex`, `source/lecture-2-content.tex`,
  `source/presenter-notes.tex`): "Chapters 11–12", "Book 11.x",
  "Book 12.x", "Chapter 10" (reciprocity), and the assignments "Chapter 11
  Exercises 2, 8, 11, 13" and "Chapter 12 Exercises 1, 4, 6, 10". Add one
  to each chapter number. Section and exercise numbers inside those
  chapters did not move. Old 11.8 (certificate for 97) is now 12.8 with
  the prime 101; old 11.13 (curve modulo 35) is now 12.13 with a curve
  modulo 77.

Other destination names are generated counters and move whenever
unnumbered material is added: "Further reading" was `appendix*.97` and is
`appendix*.114`; the index heading was `section*.98` and is `section*.115`.
`main.tex` keeps a legacy target `appendix*.66` on the further-reading
page and a stable target `book-index` on the index. Nothing in the
repository links to the generated names today.

A suggestion for later, not done here: give the dozen link targets fixed
names (for example `\hypertarget{dest:pell}{}` beside the section
heading), in the way `book-index` already works, and link to those. Then
future reordering cannot break or silently redirect a link.

## 3. Chapters and sections: every destination

| Old destination | New destination | Title |
|---|---|---|
| `chapter.1` | `chapter.1` | The algorithm hidden in a rectangle |
| `section.1.1` | `section.1.1` | Divisibility as structure |
| `section.1.2` | `section.1.2` | Euclid's algorithm |
| `section.1.3` | `section.1.3` | Running the movie backward |
| `chapter.2` | `chapter.2` | Every integer has an address |
| `section.2.1` | `section.2.1` | Euclid's lemma |
| `section.2.2` | `section.2.2` | Existence and uniqueness |
| `section.2.3` | `section.2.3` | An exponent-parity proof of irrationality |
| `section.2.4` | `section.2.4` | The sieve of Eratosthenes |
| `section.2.5` | `section.2.5` | There is no last prime |
| `section.2.6` | `section.2.6` | Euler's product and the infinitude of primes |
| `chapter.3` | `chapter.3` | Fractions inside fractions |
| `section.3.1` | `section.3.1` | Euclid, folded up |
| `section.3.2` | `section.3.2` | Linear fractional transformations |
| `section.3.3` | `section.3.3` | The matrix engine |
| `section.3.4` | `section.3.4` | Extended Euclid in the convergents |
| `section.3.5` | `section.3.5` | Infinite continued fractions |
| `section.3.6` | `section.5.1` | A parallel periodicity: digits in base b |
| `section.3.7` | `section.5.2` | Periodic tails are fixed points |
| `section.3.8` | `section.5.3` | Why every quadratic irrational repeats |
| `section.3.9` | `section.5.4` | Galois: when repetition starts immediately |
| `section.3.10` | `section.5.5` | Periodicity meets Pell's equation |
| `section.3.11` | `section.5.6` | The Cattle of the Sun: Archimedes' challenge |
| `chapter.4` | `chapter.4` | Arithmetic on a clock |
| `section.4.1` | `section.4.1` | Legal arithmetic |
| `section.4.2` | `section.4.2` | Extended gcd: division comes with a certificate |
| `section.4.3` | `section.4.3` | Solving a linear congruence with the same algorithm |
| `section.4.4` | `section.4.4` | Reassembling remainders |
| `section.4.5` | `section.4.5` | Chinese remainders become Lagrange interpolation |
| `section.4.6` | `section.4.6` | Fast powers and patterns |
| `section.4.7` | `section.4.7` | Fibonacci residues: why the pattern must repeat |
| `chapter.5` | `chapter.6` | A theorem you can rotate |
| `section.5.1` | `section.6.1` | Words on a circular loom |
| `section.5.2` | `section.6.2` | A subtle choice: labeled words or necklaces? |
| `section.5.3` | `section.6.3` | From prime lengths to prime powers |
| `section.5.4` | `section.6.4` | Counting units with CRT |
| `section.5.5` | `section.6.5` | Euler's theorem: put the prime powers together |
| `section.5.6` | `section.6.6` | Using Fermat for a prime modulus |
| `section.5.7` | `section.6.7` | The sum formula over the prime field |
| `section.5.8` | `section.7.1` | Multiplicative functions: work one prime at a time |
| `section.5.9` | `section.7.2` | Möbius inversion: undo a divisor sum |
| `section.5.10` | `section.7.3` | Bonus: Möbius inversion on partially ordered sets |
| `subsection.5.10.1` | `subsection.7.3.1` | Orders, intervals, and diagrams |
| `subsection.5.10.2` | `subsection.7.3.2` | Define the inverse by cancellation |
| `subsection.5.10.3` | `subsection.7.3.3` | Three familiar inversions |
| `subsection.5.10.4` | `subsection.7.3.4` | A coefficient larger than one: partitions |
| `subsection.5.10.5` | `subsection.7.3.5` | Independent orders multiply the coefficients |
| `subsection.5.10.6` | `subsection.7.3.6` | The algebra behind the cancellation |
| `section.5.11` | `section.7.4` | Bonus: interpolation and Fourier inversion |
| `subsection.5.11.1` | `subsection.7.4.1` | Evaluate a polynomial on a circle |
| `subsection.5.11.2` | `subsection.7.4.2` | Lagrange selectors are the inverse Fourier transform |
| `subsection.5.11.3` | `subsection.7.4.3` | CRT explains multiplication in Fourier coordinates |
| `subsection.5.11.4` | `subsection.7.4.4` | What the three inversions share |
| `chapter.6` | `chapter.8` | The reusable machine |
| `section.6.1` | `section.8.1` | One operation, four rules |
| `section.6.2` | `section.8.2` | Powers and cyclic subgroups |
| `section.6.3` | `section.8.3` | Cosets and Lagrange's theorem |
| `section.6.4` | `section.8.4` | Fermat and Euler through Lagrange |
| `section.6.5` | `section.8.5` | A second standard proof without naming Lagrange |
| `chapter.7` | `chapter.9` | Arithmetic in Pascal's triangle |
| `section.7.1` | `section.9.1` | The binomial theorem by counting choices |
| `section.7.2` | `section.9.2` | Prime rows |
| `section.7.3` | `section.9.3` | Measuring divisibility one prime at a time |
| `chapter.8` | `chapter.10` | How crowded are the primes? |
| `section.8.1` | `section.10.1` | The central binomial squeeze |
| `section.8.2` | `section.10.2` | An upper bound for the prime product |
| `section.8.3` | `section.10.3` | A lower bound from an lcm |
| `section.8.4` | `section.10.4` | From weighted primes to ordinary counting |
| `section.8.5` | `section.10.5` | What the zeta function records about primes |
| `chapter.9` | `chapter.14` | Capstone studio |
| `section.9.1` | `section.14.1` | Project menu |
| `section.9.2` | `section.14.2` | Required deliverables |
| `section.9.3` | `section.14.3` | Evaluation rubric |
| `section.9.4` | `section.14.4` | A final synthesis prompt |
| `chapter.10` | `chapter.11` | Squares, signs, and reciprocity |
| `section.10.1` | `section.11.1` | Which residues are squares? |
| `section.10.2` | `section.11.2` | Gauss's lemma: record the minus signs |
| `section.10.3` | `section.11.3` | Zolotarev's proof: three fillings of a grid |
| `section.10.4` | `section.11.4` | Eisenstein's proof: split a rectangle by a line |
| `section.10.5` | `section.11.5` | Gauss's sum method: determine the phase |
| `subsection.10.5.1` | `subsection.11.5.1` | Fix the root of unity before summing |
| `subsection.10.5.2` | `subsection.11.5.2` | The Fourier matrix supplies the missing sign |
| `subsection.10.5.3` | `subsection.11.5.3` | CRT turns the evaluation into reciprocity |
| `section.10.6` | `section.11.6` | Jacobi symbols: composite denominators |
| `section.10.7` | `section.11.7` | Compute the symbol without factoring |
| `section.10.8` | `section.11.8` | Exercises |
| `chapter.11` | `chapter.12` | Primality and factoring |
| `section.11.1` | `section.12.1` | What does a computation establish? |
| `section.11.2` | `section.12.2` | Repeated squaring and the limits of Fermat's test |
| `section.11.3` | `section.12.3` | A test built from Jacobi symbols |
| `section.11.4` | `section.12.4` | Miller–Rabin and square roots of one |
| `section.11.5` | `section.12.5` | A primality certificate from orders |
| `section.11.6` | `section.12.6` | Factoring by arranging a useful gcd |
| `subsection.11.6.1` | `subsection.12.6.1` | Fermat: nearby factors and a difference of squares |
| `subsection.11.6.2` | `subsection.12.6.2` | Pollard's p-1 method: exploit a favorable order |
| `subsection.11.6.3` | `subsection.12.6.3` | Pollard's rho method: a collision we cannot see directly |
| `section.11.7` | `section.12.7` | A glimpse of elliptic-curve factoring |
| `section.11.8` | `section.12.8` | From isolated coincidences to many relations |
| `section.11.9` | `section.12.9` | Exercises |
| `chapter.12` | `chapter.13` | Cryptographic applications |
| `section.12.1` | `section.13.1` | RSA: a public operation with a private inverse |
| `section.12.2` | `section.13.2` | Correctness is not security |
| `section.12.3` | `section.13.3` | Hashes: short fingerprints, difficult searches |
| `section.12.4` | `section.13.4` | What Bitcoin miners hash |
| `section.12.5` | `section.13.5` | How much searching should we expect? |
| `section.12.6` | `section.13.6` | A historical header we can verify |
| `section.12.7` | `section.13.7` | Why link the work into a chain? |
| `section.12.8` | `section.13.8` | Exercises |
| `appendix.A` | `appendix.A` | Two-by-two matrices and Möbius maps |
| `section.A.1` | `section.A.1` | Multiplication and determinants |
| `section.A.2` | `section.A.2` | Matrices as fractional linear maps |
| `section.A.3` | `section.A.3` | Continued fractions as iterated products |
| `appendix.B` | `appendix.B` | Streaming arithmetic with continued fractions |
| `section.B.1` | `section.B.1` | The problem—before the machinery |
| `section.B.2` | `section.B.2` | What the unread tail means |
| `section.B.3` | `section.B.3` | The geometry: map an interval, then inspect its floor |
| `section.B.4` | `section.B.4` | The two algebraic moves |
| `section.B.5` | `section.B.5` | Worked stream: the first digits of pi/2 |
| `section.B.6` | `section.B.6` | Two inputs: rectangles replace intervals |
| `section.B.7` | `section.B.7` | The boundary problem and the interval repair |
| `section.B.8` | — (heading removed) | Exercises |
| `appendix.C` | `appendix.C` | Venus writes Euclid in the sky |
| `section.C.1` | `section.C.1` | Begin with two runners on circular tracks |
| `section.C.2` | `section.C.2` | The overtaking clock |
| `section.C.3` | `section.C.3` | Why five alignments draw a star |
| `section.C.4` | `section.C.4` | The Euclidean algorithm inside 13:8 |
| `section.C.5` | `section.C.5` | The Dresden Codex: an exact calendar model |
| `appendix.D` | `appendix.D` | Finite fields and their arithmetic |
| `section.D.1` | `section.D.1` | Rings, fields, and the prime field |
| `section.D.2` | `section.D.2` | Coordinates, exchange, and dimension |
| `section.D.3` | `section.D.3` | Build an extension before taking powers in it |
| `section.D.4` | `section.D.4` | The multiplicative group is cyclic |
| `section.D.5` | `section.D.5` | Existence and uniqueness of Galois fields |
| `section.D.6` | `section.D.6` | Count matrices by choosing a basis |
| `section.D.7` | `section.D.7` | Frobenius moves the new elements |
| `section.D.8` | `section.D.8` | Return to the Fibonacci roots |
| `section.D.9` | `section.D.9` | From a bound to the exact period |
| `section.D.10` | `section.D.10` | Bonus: every finite division ring is a field |
| `appendix.E` | `appendix.E` | Hints and solutions |
| `appendix.F` | `appendix.F` | Reference sheets |

New destinations with no predecessor:

| New destination | Title |
|---|---|
| `section.3.6` | Optional: what is one digit worth? |
| `chapter.5` | When the digits repeat |
| `chapter.7` | Sums you can undo |
| `section.8.6` | Wilson's theorem and primitive roots |
| `section.10.6` | From the weighted count to the prime number theorem |
| `section.10.7` | A prime between n and 2n |
| `section.A.4` | Determinants of larger matrices |

Sections 14.2 and 14.3 were retitled ("Suggested deliverables", "A
suggested rubric"). The "Exercises" heading at the end of Appendix B is no
longer a numbered section, so `section.B.8` does not exist in the new PDF.

## 4. Theorems, lemmas, definitions and examples

All of these share one counter per chapter, and the destination name is
`theorem.<number>` whatever the kind. "New in these chapters" lists
statements added in the December 2026 revision; they are the reason that
numbers shifted inside chapters whose own number did not change.
Appendices B and C have no numbered statements of this kind.

### Old Chapter 1 → new 1

| Old | New | What | Note |
|---|---|---|---|
| Guiding question 1.1 | Guiding question 1.1 | What is the largest square tile that exactly covers a $391\t… |  |
| Proposition 1.2 | Proposition 1.2 | Division algorithm |  |
| Theorem 1.3 | Theorem 1.3 | Euclidean algorithm |  |
| Theorem 1.4 | Theorem 1.4 | Bézout's identity |  |
| Corollary 1.5 | Corollary 1.5 | For a,b not both zero, the equation ax+by=c has integer … |  |

New in these chapters:

| New | What | Label |
|---|---|---|
| Lemma 1.6 | Coprime toolkit | `lem:coprime-toolkit` |
| Theorem 1.7 | All solutions of a linear equation | `thm:linear-diophantine` |

### Old Chapter 2 → new 2

| Old | New | What | Note |
|---|---|---|---|
| Definition 2.1 | Definition 2.1 | An integer p>1 is \emph{prime} if its only positive diviso… |  |
| Lemma 2.2 | Lemma 2.2 | Euclid |  |
| Theorem 2.3 | Theorem 2.3 | Fundamental theorem of arithmetic |  |
| Theorem 2.4 | Theorem 2.5 | The number \sqrt2 is irrational.… |  |
| Proposition 2.5 | Proposition 2.7 | gcd and lcm in coordinates | now has a title and the label `prop:gcd-lcm-exponents` |
| Proposition 2.6 | Proposition 2.8 | Why the sieve stops early |  |
| Theorem 2.7 | Theorem 2.9 | Euclid |  |

New in these chapters:

| New | What | Label |
|---|---|---|
| Lemma 2.4 | Divisibility in coordinates | `lem:exponent-divisibility` |
| Proposition 2.6 | Irrational square roots | `prop:sqrt-irrational` |

### Old Chapter 3 → new 3, 5

| Old | New | What | Note |
|---|---|---|---|
| Definition 3.1 | Definition 3.1 | A finite simple continued fraction is \[ [a_0;a_1,\dots,a_n]… |  |
| Proposition 3.2 | Proposition 3.2 | Composition is matrix multiplication |  |
| Theorem 3.3 | Theorem 3.4 | Remainders from convergents |  |
| Theorem 3.4 | Theorem 3.5 | Determinant identity |  |
| Example 3.5 | Example 3.7 | The silver staircase |  |
| Theorem 3.6 | Theorem 3.8 | The alternating squeeze |  |
| Theorem 3.7 | Theorem 3.10 | Approximation by convergents |  |
| Theorem 3.8 | Theorem 3.11 | Legendre's approximation criterion |  |
| Theorem 3.9 | Theorem 5.1 | When the repeating block begins immediately |  |
| Definition 3.10 | Definition 5.2 | An infinite continued fraction is \emph{eventually periodic}… |  |
| Definition 3.11 | Definition 5.3 | A \emph{quadratic irrational} (or quadratic surd) is an irra… |  |
| Lemma 3.12 | Lemma 5.5 | A nontrivial fixed point is quadratic |  |
| Theorem 3.13 | Theorem 5.6 | Lagrange |  |
| Example 3.14 | Example 5.7 | A prefix changes the equation, not its degree |  |
| Definition 3.15 | Definition 5.8 | A quadratic irrational x is \emph{reduced} if \[ x>1\qquad… |  |
| Example 3.16 | Example 5.9 | The states for \sqrt3 |  |
| Theorem 3.17 | Theorem 5.11 | Galois's pure-periodicity criterion |  |
| Example 3.18 | Example 5.12 | Two inequalities, both necessary |  |
| Corollary 3.19 | Corollary 5.13 | The conjugate reverses the period |  |
| Theorem 3.20 | Theorem 5.14 | The square-root palindrome |  |
| Lemma 3.21 | Lemma 5.15 | The complete quotient measures the Pell remainder |  |
| Theorem 3.22 | Theorem 5.16 | Exactly which convergents solve Pell |  |
| Example 3.23 | Example 5.17 | An odd period: D=13 |  |
| Proposition 3.24 | Proposition 5.18 | All positive Pell solutions are powers |  |

New in these chapters:

| New | What | Label |
|---|---|---|
| Proposition 3.3 | Convergents from matrix products | `prop:convergent-recurrence` |
| Example 3.6 | Floor and flip | `eg:sqrt7-table` |
| Proposition 3.9 | Infinite continued fractions | `prop:infinite-cf` |
| Lemma 5.4 | Conjugation respects arithmetic | `lem:conjugation` |
| Example 5.10 | A start outside the box | `eg:nonreduced-start` |
| Corollary 5.19 | Convergents and powers agree | `cor:pell-all-powers` |

### Old Chapter 4 → new 4

| Old | New | What | Note |
|---|---|---|---|
| Definition 4.1 | Definition 4.1 | Congruence modulo n | reworded: the modulus may now be any positive integer; label `def:congruence` |
| Definition 4.2 | Definition 4.5 | A residue a is a \emph{unit modulo n} if there exists $b… |  |
| Theorem 4.3 | Theorem 4.6 | Invertibility criterion |  |
| Example 4.4 | Example 4.8 | An inverse without guessing |  |
| Proposition 4.5 | Proposition 4.9 | Linear congruence |  |
| Example 4.6 | Example 4.10 | A nonunit can give several solutions |  |
| Theorem 4.7 | Theorem 4.11 | Chinese remainder theorem |  |
| Example 4.8 | Example 4.12 | Construct, reduce, and check |  |
| Proposition 4.9 | Proposition 4.13 | When two clocks share a factor |  |
| Theorem 4.10 | Theorem 4.17 | Lagrange interpolation |  |
| Example 4.11 | Example 4.18 | Three values determine a quadratic |  |
| Theorem 4.12 | Theorem 4.19 | Fibonacci periodicity from the starting pair |  |
| Example 4.13 | Example 4.20 | A zero is not yet a restart |  |
| Proposition 4.14 | Proposition 4.21 | CRT combines periods |  |

New in these chapters:

| New | What | Label |
|---|---|---|
| Proposition 4.2 | Residues are remainders | `prop:residues` |
| Proposition 4.3 | Congruences add and multiply | `prop:congruence-arithmetic` |
| Example 4.4 | Reduce early and often | `eg:reduce-early` |
| Proposition 4.7 | Arithmetic of units | `prop:unit-group` |
| Example 4.14 | Two clocks with a common factor | — |
| Proposition 4.15 | Division with remainder | `prop:poly-division` |
| Corollary 4.16 | Root bound | `cor:root-bound` |

### Old Chapter 5 → new 6, 7

| Old | New | What | Note |
|---|---|---|---|
| Lemma 5.1 | Lemma 6.1 | Prime orbit dichotomy |  |
| Theorem 5.2 | Theorem 6.2 | Fermat's little theorem, necklace form |  |
| Lemma 5.3 | Lemma 6.3 | A rotation period divides the length |  |
| Example 5.4 | Example 6.4 | Nine positions, one subtraction |  |
| Proposition 5.5 | Proposition 6.5 | The prime-power necklace congruence |  |
| Definition 5.6 | Definition 6.6 | Euler's \emph{totient function} counts integers coprime to t… |  |
| Proposition 5.7 | Proposition 6.7 | Multiplicativity from CRT |  |
| Theorem 5.8 | Theorem 6.8 | Euler, from necklaces and CRT |  |
| Example 5.9 | Example 6.9 | A composite modulus |  |
| Definition 5.10 | Definition 7.1 | An \emph{arithmetic function} assigns a real number f(n) t… |  |
| Definition 5.11 | Definition 7.2 | The \emph{Dirichlet convolution} of arithmetic functions $f,… |  |
| Proposition 5.12 | Proposition 7.3 | The convolution of two multiplicative functions is multiplic… |  |
| Proposition 5.13 | Proposition 7.4 | For every positive integer n, \[ \sum_{d\mid n}\varphi(d)=… |  |
| Definition 5.14 | Definition 7.5 | An integer is \emph{squarefree} if no prime square divides i… |  |
| Lemma 5.15 | Lemma 7.6 | Cancellation over the divisors |  |
| Theorem 5.16 | Theorem 7.7 | Möbius inversion on divisors |  |
| Example 5.17 | Example 7.8 | Recover the totient |  |
| Definition 5.18 | Definition 7.9 | For comparable elements of a finite poset, define its \emph{… |  |
| Theorem 5.19 | Theorem 7.10 | Möbius inversion on a finite poset |  |
| Lemma 5.20 | Lemma 7.11 | Orthogonality of roots of unity |  |
| Example 5.21 | Example 7.12 | Four samples recover four coefficients |  |

New in these chapters:

| New | What | Label |
|---|---|---|
| Proposition 6.10 | A denominator coprime to the base | `prop:pure-periodic-converse` |
| Example 6.11 | Thirteenths in decimal | — |

### Old Chapter 6 → new 8

| Old | New | What | Note |
|---|---|---|---|
| Definition 6.1 | Definition 8.1 | A \emph{group} is a set G with an operation \ast such th… |  |
| Theorem 6.2 | Theorem 8.4 | Lagrange |  |
| Corollary 6.3 | Corollary 8.5 | For every g in a finite group G, $\operatorname{ord}(g)\… |  |
| Theorem 6.4 | Theorem 8.7 | Euler |  |

New in these chapters:

| New | What | Label |
|---|---|---|
| Lemma 8.2 | Exponents count modulo the order | `lem:order-divides` |
| Example 8.3 | All the orders in one small group | `ex:units-mod-9` |
| Example 8.6 | A group that does not commute | `ex:s3-cosets` |
| Theorem 8.8 | Wilson | `thm:wilson` |
| Theorem 8.9 | Primitive roots exist | `thm:primitive-root` |

### Old Chapter 7 → new 9

| Old | New | What | Note |
|---|---|---|---|
| Definition 7.1 | Definition 9.1 | For integers 0\le k\le n, \[ \binom nk=\frac{n!}{k!(n-k)!}… |  |
| Proposition 7.2 | Proposition 9.2 | Pascal and symmetry |  |
| Theorem 7.3 | Theorem 9.3 | Binomial theorem |  |
| Proposition 7.4 | Proposition 9.4 | Vandermonde |  |
| Theorem 7.5 | Theorem 9.6 | If p is prime and 1\le k\le p-1, then \[ p\divides\binom… |  |
| Definition 7.6 | Definition 9.7 | For nonzero integer m, v_p(m) is the exponent of p in … |  |
| Theorem 7.7 | Theorem 9.8 | Legendre |  |
| Theorem 7.8 | Theorem 9.10 | Kummer's carry rule |  |
| Example 7.9 | Example 9.12 | To find v_2\binom{10}{3}, add 3=0011_2 and 7=0111_2: \… |  |

New in these chapters:

| New | What | Label |
|---|---|---|
| Lemma 9.5 | Absorption | `lem:absorption` |
| Example 9.9 | The power of 2 in 10! | `ex:legendre-ten` |
| Corollary 9.11 | No carries, no factor of p | `cor:kummer-digits` |
| Theorem 9.13 | Lucas | `thm:lucas-binomial` |
| Example 9.14 | Take p=7, n=17=23_7 and k=8=11_7. Lucas gives $\binom{… | `ex:lucas-seventeen` |

### Old Chapter 8 → new 10

| Old | New | What | Note |
|---|---|---|---|
| Lemma 8.1 | Lemma 10.1 | For x\ge2, \[ \vartheta(x)\le 2(\log2)x. \]… |  |
| Theorem 8.2 | Theorem 10.2 | Chebyshev estimate |  |

New in these chapters:

| New | What | Label |
|---|---|---|
| Proposition 10.3 | If \vartheta(x)/x tends to 1 as x grows, then so does … | `prop:theta-to-pi` |
| Theorem 10.4 | Bertrand's postulate | `thm:bertrand` |
| Lemma 10.5 | Let n\ge3 and let p^{r} be the exact power of a prime $p… | `lem:central-prime-powers` |

### Old Chapter 10 → new 11

| Old | New | What | Note |
|---|---|---|---|
| Definition 10.1 | Definition 11.1 | Legendre symbol |  |
| Theorem 10.2 | Theorem 11.2 | Euler's criterion |  |
| Theorem 10.3 | Theorem 11.3 | Quadratic reciprocity |  |
| Lemma 10.4 | Lemma 11.6 | Gauss |  |
| Lemma 10.5 | Lemma 11.9 | Zolotarev |  |
| Lemma 10.6 | Lemma 11.10 | The floor-sum form of Gauss's lemma |  |
| Lemma 10.7 | Lemma 11.11 | Twisting a prime Gauss sum |  |
| Lemma 10.8 | Lemma 11.12 | Magnitude, including composite odd moduli |  |
| Theorem 10.9 | Theorem 11.13 | Gauss's exact evaluation |  |
| Definition 10.10 | Definition 11.14 | Jacobi symbol |  |
| Theorem 10.11 | Theorem 11.15 | Jacobi reciprocity and supplements |  |
| Proposition 10.12 | Proposition 11.16 | Correctness and termination |  |

New in these chapters:

| New | What | Label |
|---|---|---|
| Proposition 11.4 | When 5 is a square | `prop:five-square` |
| Example 11.5 | Three more patterns | `exa:reciprocity-patterns` |
| Lemma 11.7 | Signs of permutations | `lem:perm-sign` |
| Example 11.8 | Multiplication by 2 modulo 7 | `exa:times-two-mod-seven` |

### Old Chapter 11 → new 12

| Old | New | What | Note |
|---|---|---|---|
| Proposition 11.1 | Proposition 12.1 | The algorithm returns the residue of a^{e_0} modulo n, w… |  |
| Example 11.2 | Example 12.2 | A Fermat pseudoprime |  |
| Theorem 11.3 | Theorem 12.4 | Solovay--Strassen bound |  |
| Corollary 11.4 | Corollary 12.5 | For a fixed odd composite n, the probability that k inde… |  |
| Proposition 11.5 | Proposition 12.6 | Every prime passes every Miller--Rabin round.… |  |
| Example 11.6 | Example 12.8 | The two faces of base 2 |  |
| Theorem 11.7 | Theorem 12.10 | Rabin's bound; quoted |  |
| Theorem 11.8 | Theorem 12.11 | Lucas's criterion |  |
| Example 11.9 | Example 12.12 | Certifying 97 |  |
| Example 11.10 | Example 12.14 | A failed inverse becomes a factor |  |

New in these chapters:

| New | What | Label |
|---|---|---|
| Proposition 12.3 | All units pass, or at most half the bases | `prop:fermat-liars` |
| Example 12.7 | One prime, three ways to pass | `exa:mr-prime` |
| Example 12.9 | Miller--Rabin catches 561 | `exa:mr-561` |
| Example 12.13 | A certificate inside a certificate | `exa:pratt-227` |

### Old Chapter 12 → new 13

| Old | New | What | Note |
|---|---|---|---|
| Theorem 12.1 | Theorem 13.1 | RSA correctness for every message |  |
| Example 12.2 | Example 13.2 | A complete small key |  |
| Example 12.3 | Example 13.3 | A small classroom puzzle |  |

### Old Appendix A → Appendix A

| Old | New | What | Note |
|---|---|---|---|
| Definition A.1 | Definition A.1 | The group \operatorname{GL}_2(\Z) consists of the integer … |  |
| Proposition A.2 | Proposition A.2 | Integer reversibility |  |
| Example A.3 | Example A.3 | For [4;2,6,7]=415/93, \[ D(4)D(2)D(6)D(7) =\begin{pmatrix}… |  |

New in these chapters:

| New | What | Label |
|---|---|---|
| Definition A.4 | Determinant | `def:determinant` |
| Lemma A.5 | Determinants and columns | `lem:det-columns` |
| Proposition A.6 | Determinants multiply | `prop:det-multiplicative` |
| Proposition A.7 | Invertible matrices | `prop:det-invertible` |
| Corollary A.8 | Change of basis | `cor:similar-trace-det` |
| Proposition A.9 | Vandermonde determinant | `prop:vandermonde-det` |

### Old Appendix D → Appendix D

| Old | New | What | Note |
|---|---|---|---|
| Definition D.1 | Definition D.1 | A \emph{ring} has an abelian group operation called addition… |  |
| Proposition D.2 | Proposition D.2 | A finite commutative ring with no zero divisors is a field. … |  |
| Definition D.3 | Definition D.3 | The \emph{characteristic} of a ring is the least positive in… |  |
| Proposition D.4 | Proposition D.4 | Every finite field has prime characteristic p and contains… |  |
| Definition D.5 | Definition D.5 | The \emph{span} of v_1,\ldots,v_r is the set of their line… |  |
| Lemma D.6 | Lemma D.7 | Exchange |  |
| Corollary D.7 | Corollary D.8 | Any two finite bases of a vector space have the same length.… |  |
| Example D.8 | Example D.6 | Coordinates over a prime field |  |
| Theorem D.9 | Theorem D.9 | The necessary size of a finite field |  |
| Proposition D.10 | Proposition D.10 | Division in the new arithmetic |  |
| Lemma D.11 | Lemma D.11 | Combining coprime orders |  |
| Theorem D.12 | Theorem D.12 | Cyclicity of finite-field multiplication |  |
| Example D.13 | Example D.13 | In \F_7^\times, 6 has order 2 and 4 has order 3. T… |  |
| Lemma D.14 | Lemma D.14 | Adjoin one root |  |
| Theorem D.15 | Theorem D.16 | Classification of finite fields |  |
| Example D.16 | Example D.19 | Two presentations, one field |  |
| Theorem D.17 | Theorem D.20 | Frobenius on a finite extension |  |
| Example D.18 | Example D.21 | Frobenius is conjugation in \F_{49} |  |
| Proposition D.19 | Proposition D.22 | The automorphisms of \F_{p^n} are exactly $\operatorname{i… |  |
| Proposition D.20 | Proposition D.23 | A period is a simultaneous multiplicative order |  |
| Example D.21 | Example D.24 | The period modulo 7 |  |
| Lemma D.22 | Lemma D.26 | The polynomials \Phi_n are monic with integer coefficients… |  |
| Theorem D.23 | Theorem D.27 | Wedderburn's little theorem |  |
| Corollary D.24 | Corollary D.28 | A finite ring with 1\ne0 and no zero divisors is a field, … |  |

New in these chapters:

| New | What | Label |
|---|---|---|
| Example D.15 | Fields with four and eight elements | `ex:f4-f8` |
| Corollary D.17 | Irreducible polynomials of every degree | `cor:irreducible-every-degree` |
| Example D.18 | The existence proof for q=9 | `ex:existence-q9` |
| Example D.25 | The class equation of \operatorname{GL}_2(\F_2) | `ex:class-equation-gl2` |

## 5. Numbered equations

Only labelled equations are listed. These are all the equations that the
book itself refers to by number.

| Old | New | Label |
|---|---|---|
| (3.1) | (3.2) | `eq:cf-matrix-product` |
| (3.2) | (5.1) | `eq:mobius-fixed-point` |
| (3.3) | (5.2) | `eq:prefix-conjugation` |
| (3.4) | (5.3) | `eq:quadratic-state-recurrence` |
| (3.5) | (5.4) | `eq:reduced-state-bounds` |
| (3.6) | (5.5) | `eq:reduced-predecessor` |
| (3.7) | (5.6) | `eq:pell-error` |
| (3.8) | (5.7) | `eq:pell-state-return` |
| (3.9) | (5.8) | `eq:pell-remainder` |
| (3.10) | (5.9) | `eq:pell-period` |
| (3.11) | (5.10) | `eq:cattle-shapes` |
| (3.12) | (5.11) | `eq:cattle-total-scale` |
| (3.13) | (5.12) | `eq:cattle-large-pell` |
| (3.14) | (5.13) | `eq:cattle-small-pell` |
| (3.15) | (5.14) | `eq:cattle-exact-total` |
| (8.1) | (10.2) | `eq:central-squeeze` |
| (8.2) | (10.3) | `eq:psi-lower` |
| (8.3) | (10.5) | `eq:theta-lower` |
| (B.1) | (B.1) | `eq:tail-invariant` |
| (B.2) | (B.2) | `eq:tail-shift` |
| (B.3) | (B.3) | `eq:prefix-state` |
| (B.4) | (B.4) | `eq:mobius-derivative-b` |
| (B.5) | (B.5) | `eq:unary-absorb` |
| (B.6) | (B.6) | `eq:unary-emit` |
| (B.7) | (B.7) | `eq:bihomographic` |
| (B.8) | (B.8) | `eq:four-corners` |
| (B.9) | (B.9) | `eq:binary-absorb-u` |
| (B.10) | (B.10) | `eq:binary-absorb-v` |
| (B.11) | (B.11) | `eq:binary-emit` |
| (C.1) | (C.1) | `eq:venus-beat` |
| (C.2) | (C.2) | `eq:venus-mobius` |
| (C.3) | (C.3) | `eq:dresden-block` |
| (C.4) | (C.4) | `eq:dresden-long` |

## 6. Exercises

Solutions follow the exercises: the entry for Exercise *c.n* is item *n*
under the heading for Chapter *c* in Appendix E.

### Old Chapter 3 → new Chapters 3 and 5

| Old | New | Remark |
|---|---|---|
| 3.1 | 3.1 | |
| 3.2 | 3.2 | |
| 3.3 | 3.7 | now asks for the induction without matrices |
| 3.4 | 3.3 | |
| 3.5 | 3.8 | |
| 3.6 | — | calendar exercise dropped (the aside remains); 3.13 on the Metonic cycle takes its place |
| 3.7 | 3.14 | |
| 3.8 | 3.6 | the proof moved into the text; the exercise is now the worked table for 527/341 |
| 3.9 | 3.9 | |
| 3.10 | — | the product formula is now proved in the text (Proposition 3.3); 3.5 takes its place |
| 3.11 | 5.1 | |
| 3.12 | 5.2 | |
| 3.13 | — | now Theorem 5.1 and Proposition 6.10 in the text; 5.3 takes its place |
| 3.14 | 3.12 | |
| 3.15 | 5.4 | |
| 3.16 | 5.9 | different numbers: $(2+\sqrt7)/3$ and $(3+\sqrt7)/2$ |
| 3.17 | — | the derivation is in the text; 5.13 (right-hand side $\pm2$) takes its place |
| 3.18 | 5.14 | $\sqrt7$ in place of $\sqrt3$ |
| 3.19 | 3.15 | |
| 3.20 | 3.4 | |
| 3.21 | 5.5 | |
| 3.22 | 5.6 | |
| 3.23 | 5.10 | list of numbers changed |
| 3.24 | 5.7 | |
| 3.25 | 5.11 | |
| 3.26 | 5.12 | |
| 3.27 | 5.15 | |
| 3.28 | 5.16 | |
| 3.29 | 5.17 | |
| 3.30 | 5.18 | |
| 3.31 | 5.19 | |
| 3.32 | 5.21 | |
| 3.33 | 5.22 | |
| 3.34 | 5.23 | |

New exercises with no predecessor: 3.5, 3.10, 3.11, 3.13, 5.3, 5.8, 5.13,
5.20.

### Old Chapter 5 → new Chapters 6 and 7

| Old | New |
|---|---|
| 5.1–5.14 | 6.1–6.14 (same order) |
| 5.15–5.22 | 7.1–7.8 (same order) |
| 5.23–5.28 | 7.11–7.16 (same order) |
| 5.29–5.31 | 7.17–7.19 (same order) |

New exercises with no predecessor: 6.15, 6.16 (period of a word; decimal
periods of 1/37 and 1/41), 7.9, 7.10 (Farey aside).

### All other chapters

Only the chapter number changes; an old exercise keeps its position. The
table lists where the December 2026 revision replaced, revised or added
exercises.

| Old chapter | New chapter | Old numbers keep their position | Replaced in place by a different exercise | Same topic, data or wording revised | Appended (new numbers) |
|---|---|---|---|---|---|
| 1 | 1 | yes | — | 6 | 8, 9, 10, 11 |
| 2 | 2 | yes | 3 | 4, 5, 7, 9 | 11, 12 |
| 4 | 4 | yes | 1, 2 | 14 | 19, 20 |
| 6 | 8 | yes | 4 | — | 9, 10, 11, 12 |
| 7 | 9 | yes | — | 6 | 9, 10 |
| 8 | 10 | yes | 2 | 4 | 9, 10, 11 |
| 10 | 11 | yes | 11 | 15, 17 | 19, 20, 21 |
| 11 | 12 | yes | — | 8, 12, 13 | 17, 18, 19 |
| 12 | 13 | yes | — | 9 | 13 |
| A | A | yes | — | — | — |
| B | B | yes | — | — | — |
| C | C | yes | — | 7 | 8 |
| D | D | yes | — | — | 19, 20, 21, 22, 23, 24 |

## 7. Notebooks

The nine notebooks keep their numbers and file names. Their place in the
book is now: Notebook 1 with Chapters 1–3 and a first look at Chapter 5;
Notebook 2 with Chapters 4, 6, 8 and Appendix D; Notebook 3 with Chapters
2, 9, 10; Notebooks 4 and 5 with Chapter 5; Notebook 6 with Chapter 7;
Notebook 7 with Chapters 11–12; Notebooks 8 and 9 with Chapters 12–13.
The editable notebooks and scripts and their website downloads now use
these references. All nine notebooks ran in fresh SageMath 10.9 kernels.

## 8. Companion materials for the December edition

- The book PDF and `../website/public/course-packet.pdf` are identical copies
  of the 251-page web edition. The public packet and lecture URLs stay the same.
- The continued-fractions and primality/cryptography lecture packages include
  updated presenter notes, student slides and editable source archives.
- Problem Set 3 now assigns Sections 6.3–6.7 and 7.1–7.2. Problem Set 4
  assigns Sections 7.3–7.4, and the valuations assignment uses Chapters 9–10.
  The instructor copies use the same readings. The necklace sampler cites
  Chapter 6.
- The paperback wrap uses the 253-page print interior, rounded to 254 bound
  pages for the spine calculation. The front-cover artwork is identical.

## 9. December 6 publication

Site version 25 was published from Sites source commit
`7af57c6b8578a5c9db9069a50aa01714f538cb23` (deployment
`appgdep_6b15a9e12f3c8191b0686273ac240002`). The public packet has SHA-256
`62d15428f0f292314fceb8efdbd18bfe625062c94bfa95ff9457401330a539fa`.

All 146 numbered PDF bookmarks matched the tables above. All 149 bookmark
titles and printed page numbers agreed across editions, and all 1,326 internal
links in the web PDF resolved. On both public domains, the 14 chapter cards
matched the book, all 16 topic links opened the expected named destinations,
and all 27 linked student downloads matched the repository bytes.
The website passed its 30 tests in both the course and publishing checkouts.
[Course website](https://numbertheoryintro.dimensionreducers.ai/) ·
[Sites domain](https://patterns-proofs-primes-course.ig-riv.chatgpt.site/)
