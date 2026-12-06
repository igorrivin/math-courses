# Patterns, Proofs, and Primes

This folder contains an adaptable one-semester introductory number theory course.

## Files

- `main.tex`: master LaTeX source (web edition: one-sided, tinted pages).
- `print.tex`: print edition of the same text (two-sided, white pages,
  binding margin, typeset title page). Its page numbers agree with the
  web edition.
- `RENUMBERING.md`: old and new chapter, section, theorem, equation and
  exercise numbers after the December 2026 restructuring, with the public
  links that depend on them.
- `chapters/`: course design, fourteen chapters (including the capstone menu; the numeric prefixes of the file names are historical and no longer match the chapter numbers), appendices on matrix
  algebra, Gosper's continued-fraction arithmetic, and Venus's astronomical
  cycles, finite fields and division rings, hints or solutions to each numbered exercise, and reference sheets.
- `figures/portraits/` contains the ten archival illustrations for the biographical boxes. Each caption links to its source. The [illustration credits](figures/portraits/credits.toml) record the collection, rights, and exact image used.
- `notebooks/`: twelve optional SageMath/Jupyter labs. The first includes the
  sieve, extended-Euclidean/convergent correspondence, alternating bounds,
  Khinchin--Levy experiments, Gosper's homographic matrix updates, and exact
  Pell/Archimedes calculations. Its Pell and cattle cells also run unchanged
  in standard Python, independently of the earlier Sage cells.
- `patterns_proofs_primes.pdf`: compiled student/instructor packet.

## Compile

Run from this folder:

```sh
latexmk -pdf main.tex     # web edition
latexmk -pdf print.tex    # print edition
```

For a manual build, run `pdflatex main.tex`, then `makeindex main.idx`,
then `pdflatex main.tex` twice to resolve the contents, index, and references.
After repagination, rerun `makeindex main.idx` and `pdflatex main.tex` if
any index entries have moved.
Copy the finished `main.pdf` to `patterns_proofs_primes.pdf` and to
`../website/public/course-packet.pdf` together.
The web packet and its companion use the December 2026 numbering.
Check the linked topics in `RENUMBERING.md` whenever the book is reordered.

## Cover

The [front cover](cover/front-cover.pdf) is the first page of the reading edition. A [300 dpi PNG](cover/front-cover.png) is available for catalogs, and a [one-page paperback wrap](cover/paperback-wrap.pdf) includes the back and spine.

The cover draws the Ford circles from capstone project N. The circle at a reduced fraction $a/b$ touches the number line there and has radius $1/(2b^2)$. The front shows the proper fractions with denominators through 20, cropped between $1/4$ and $2/3$. On the back, the circle at the mediant $2/5$ touches both $1/3$ and $1/2$. The circles, engraved lines and lettering are vectors. The embedded typefaces are Cochineal and TeX Gyre Heros.

The paperback example uses the book’s 8.5 × 11 inch trim and standard color on white paper. The 253-page print interior rounds to 254 bound pages. This gives a 0.572008-inch spine and a 17.822008 × 11.25 inch spread, including 0.125 inch of bleed at each outer edge. The back reserves 2 × 1.2 inches for the printer’s barcode. The source reads the dimensions and page count from the interior PDF. [KDP cover dimensions](https://kdp.amazon.com/en_US/help/topic/G201953020) · [Page count](https://kdp.amazon.com/en_US/help/topic/G202145060) · [Barcode placement](https://kdp.amazon.com/en_US/help/topic/G5HDYGP4BXLX4RUW)

To rebuild the artwork from this directory, use Python with ReportLab and pypdf, TeX Live for its fonts, and Poppler for the PNG.

```sh
latexmk -pdf print.tex
python3 cover/make_cover.py --interior print.pdf
pdftoppm -png -singlefile -r 300 cover/front-cover.pdf cover/front-cover
```

For a new print edition, pass its final interior to the same script. The `--stock` option selects the KDP paper and ink combination. Use `--spine-inches` for a printer-supplied spine and `--trim WIDTH_IN HEIGHT_IN` when the interior includes unmarked bleed. Use `--output DIRECTORY` to keep an alternate printer’s files separately.

The source uses standard TeX Live packages: TikZ, tcolorbox, amsmath, hyperref, booktabs, and related dependencies.

## Final projects

Chapter 14 (`chapters/09_capstone.tex`) offers fourteen final-project
choices. The original four cover Pell equations, necklaces, Pascal's
triangle modulo a prime, and prime counting. Ten further options cover
RSA, the history of Fermat's Last Theorem, Smith normal form, Shamir
secret sharing, Reed--Solomon codes, Carmichael numbers, Gaussian integers,
quadratic reciprocity, Hensel lifting, and Farey fractions/Ford circles.

Each added option includes preparation notes, a required mathematical core,
an optional extension, and a linked starting reference. The chapter retains
the four-to-six page exposition, complete proof, original visual,
one-page proof map, five-minute oral explanation, and existing rubric.
It also asks students to supply their own worked example and locate the
arguments they use in their references. Historical and computational
projects share the same proof requirement.

## Suggested variants

- **10-week course:** omit the Pell extension, compress CRT, and assign Chebyshev's proof as a guided capstone.
- **High-school circle:** teach Chapters 1-7 and selected material from Chapter 9; make groups and Chebyshev optional.
- **Undergraduate seminar:** keep the full sequence and ask students to complete omitted estimates and Kummer's theorem details.
- **Student edition:** remove `\input{chapters/solutions}` from `main.tex` before compiling.

The notebooks use the SageMath kernel. The second, sixth, seventh, eighth, and ninth run unchanged
in standard Python too; their marked `.sage` sources are converted and mirrored
to the website by `python3 scripts/sync-notebooks.py` from the repository root.
The Jupyter figures use Matplotlib. Notebook 3 pairs Lucas residues with Kummer
carries. Notebook 10 draws multiplication cycles and cosets, Notebook 11
recreates the Ford-circle cover and magnifies its Farey neighbors, and
Notebook 12 connects the pixel choices in Bresenham’s algorithm to repeated
blocks from a continued fraction.

## Historical notes and index

Ten illustrated notes introduce the mathematicians where their arguments enter the book. The linked index of people and subjects appears in the contents and at the back. Chapter 7 uses Möbius inversion on Farey fractions to connect smooth quadrature errors with the prime number theorem and the Riemann hypothesis. The cosine example needs only divisor sums and a regular polygon.

## Euler products and prime counting

Chapter 2 builds the finite Euler product from unique factorization, bounds it below by a harmonic number, and obtains a lower bound for the number of primes up to a power of two. Varying the exponent gives the zeta function and Euler’s proof of infinitude. Chapter 10 returns to the product after Chebyshev’s estimate and follows the prime-power coefficients to the prime number theorem. Notebook 3 computes the finite products and harmonic numbers with exact rational arithmetic.

## Quadratic reciprocity

Chapter 11 adds the Legendre symbol, Euler's criterion, Gauss's lemma,
and both supplements, followed by three complete proofs:

- Zolotarev: signs of multiplication permutations and illustrated row,
  column, and CRT-diagonal grids, with the inversion count proved.
- Eisenstein: the floor-sum parity lemma and an illustrated partition of
  the lattice rectangle, including why no point lies on the diagonal.
- Gauss sums: the canonical positive exponential, twisting, the exact
  phase for every odd modulus via Schur's Fourier-matrix proof, and the
  CRT deduction of reciprocity. The matrix prerequisites are developed
  in the section; the historical attribution distinguishes Gauss's
  evaluation from Schur's proof of it.

The Jacobi section proves the extended laws, demonstrates why +1 need
not mean a square, and supplies a factoring-free Python algorithm with
its invariant, termination argument, and complete trace. There are 21
exercises and worked solutions, including the generalized Zolotarev lemma.
Notebook 7 runs in SageMath or standard Python and accompanies all three
proofs. Its final lab builds Solovay–Strassen from the Jacobi algorithm
and modular exponentiation. Students can choose one base, draw independent
random bases, or count every passing base for 561. Floating-point Gauss sums are explicitly distinguished from the
exact theorem. The capstone option now asks for work beyond the chapter.

Sources: `chapters/10_quadratic_reciprocity.tex`,
`chapters/reciprocity_gauss_sums.tex`, `chapters/reciprocity_jacobi.tex`,
`chapters/reciprocity_exercises.tex`, `chapters/reciprocity_solutions.tex`,
and `notebooks/07_quadratic_reciprocity.sage`.
Run `python3 scripts/check-quadratic-reciprocity.py` from the repository
root to check the algorithm against independent small-modulus oracles,
grid permutations, floor counts, Fourier determinants, and Gauss sums.
The December 2026 restructuring changed this chapter's number from 10 to
11. `RENUMBERING.md` lists the old and new destinations used by public links.

## Primality, factoring, and cryptographic applications

Chapter 12 separates compositeness witnesses, probable primes, primality
certificates, and proper factors. It proves repeated squaring, the complete
Solovay–Strassen half-bound, prime acceptance in Miller–Rabin, and Lucas's
order criterion. Rabin's quarter-bound and the AKS polynomial-time theorem
are explicitly quoted rather than presented as proved here. Fermat's
difference-of-squares method, Pollard's p−1, and Pollard's rho have worked
examples and bounded notebook implementations. The elliptic-curve preview
uses one exact doubling calculation modulo 35 to show how a failed inverse
reveals a factor; it does not attempt a full ECM treatment. Nineteen exercises
and solutions accompany Notebook 8.

Chapter 13 develops RSA, proves correctness for all residues including
nonunits, and explains why deterministic raw RSA is not a complete secure
encryption scheme. A separate Bitcoin treatment covers the 80-byte header,
double SHA-256, inclusive target comparison, geometric search model, nonce
exhaustion, target adjustment, and accumulated work versus block count.
Notebook 9 checks every residue for the small RSA key, runs a bounded toy
hash puzzle, and reconstructs Bitcoin's historical genesis header. Thirteen
exercises have worked solutions. The full course packet includes those
solutions, following the existing convention; the student-edition switch
above removes all solution sections together.

The calculations in scripts 8 and 9 use only the Python standard library. All twelve numbered
notebooks have also run from the first cell in fresh SageMath 10.9 kernels.
To repeat the Sage check, run the following in a Sage environment from the
repository root.

```sh
python scripts/check-sage-notebooks.py --output-dir /tmp/number-theory-notebooks \
  number-theory/book/notebooks/[0-9][0-9]_*.ipynb
python3 number-theory/book/notebooks/export_previews.py /tmp/number-theory-notebooks
```

The second command extracts the PNG from the cell marked `# Website preview`
in each executed notebook and checks its source against the current lab.
The gallery images live in `number-theory/website/public/notebook-figures/`.

Generate and mirror the notebooks with
`python3 scripts/sync-notebooks.py`. Run
`python3 scripts/check-primality-cryptography.py` for independent small-input
arithmetic checks, printed-code agreement, certificate checks, RSA round trips,
and the exact genesis hash. These are implementation checks, not proofs of
cryptographic security or the random-hash model.

Editable sources: `chapters/11_primality_factoring.tex`,
`chapters/factoring_methods.tex`, `chapters/primality_exercises.tex`,
`chapters/12_cryptography.tex`, `chapters/cryptography_exercises.tex`,
`chapters/primality_crypto_solutions.tex`, and Notebooks 8–9. The packet's
links use `chapter.12` and `chapter.13` (see `RENUMBERING.md`).

## Early-course lecture alignment

- Chapter 2 uses prime-exponent parity in the fundamental theorem of arithmetic
  to prove that `sqrt(2)` is irrational. A boxed logic aside contrasts the
  classical excluded-middle proof that irrational powers can be rational with
  the explicit witness `a = sqrt(2)`, `b = log_(sqrt(2))(3)`, whose
  irrationality is certified by unique factorization. The chapter then
  develops and justifies the sieve of Eratosthenes.
- Chapters 3 and 5 were a single Chapter 3 before December 2026.
  Chapter 3 identifies Euclidean remainders with the signed linear combinations
  encoded by convergents, derives the recurrence from unimodular matrix
  products, and uses the derivative of a Mobius tail map to prove the
  alternating monotone bounds. It also connects repeating base expansions with
  finite remainder states and states Legendre's approximation criterion.
  In Chapter 5, the linear fractional transformation toolkit leads to complete
  elementary proofs of Lagrange's eventual-periodicity theorem and Galois's
  reduced-surd criterion for pure periodicity: fixed-point equations,
  prefix conjugation, integer-state bounds, and unique reduced predecessors.
  Worked examples include the periods of square roots, a prefix that can
  be absorbed into a pure period, and reversal of a period by conjugation.
  Chapter 5, Exercises 4--12 and their solutions reinforce these arguments.
  The chapter then proves the square-root palindrome, the exact identity
  `p_(n-1)^2 - D*q_(n-1)^2 = (-1)^n*Q_n`, and the return condition
  `Q_n = 1` exactly at multiples of the least period length. These identify
  every positive and negative Pell solution, with explicit indexing and a
  proof that powers of the fundamental positive solution generate all others.
  Worked examples include `D = 13`; Chapter 5, Exercises 13--20 add practice.
  An optional section develops Archimedes' Cattle of the Sun problem from
  its seven linear conditions through the square/triangle reduction to Pell,
  retaining the essential divisibility constraint. It cites Ilan Vardi's
  1998 exposition, explains the exponent 2329 and the 206,545-digit least
  total, and includes an exact computation in the first notebook plus
  Chapter 5, Exercises 21--23 and solutions. The editable sections are
  `chapters/cf_pell.tex` and `chapters/archimedes_cattle.tex`.
  A calendar-design aside derives the Julian rule from a convergent and reconstructs the
  Gregorian $97/400$ rule after imposing a century-cycle constraint. The optional
  last section of Chapter 3 (Khinchin--Levy--Lochs) explains the surprising ``base 11'' information
  rate of a typical continued fraction, followed by empirical data for $\pi$
  and a proof that the structured continued fraction of $e$ is exceptional.
- Appendix B first states the one- and two-input continued-fraction arithmetic
  problems, then develops Gosper's algorithms from their geometric invariant:
  map the interval (or rectangle) of possible unread tails and emit a digit
  only when the entire image lies in one floor cell. It closes with the modern
  interval-valued repair for boundary cases.
- Appendix C begins with two runners on circular tracks, defines every
  astronomical term in ordinary language, derives the Earth--Venus lapping
  time, connects the approximate $13:8:5$ pattern to Fibonacci convergents and
  the five-alignment star, and contrasts this with the exact $37,960$-day
  calendar arithmetic of the Dresden Codex Venus Table.

## Modular-arithmetic lecture alignment

- Chapter 4 centers extended gcd: a forward coefficient table certifies each
  inverse, solves linear congruences, and constructs CRT selectors. The same
  selector construction for polynomial moduli gives Lagrange interpolation,
  with examples over the rationals and a prime field. Reversible Fibonacci
  pairs prove periodicity without extension fields, and CRT combines periods
  for coprime moduli. Exercises 8–18 and solutions reinforce these steps.
- Chapter 6 extends Fermat's necklace proof to Euler: begin with length 9,
  subtract all shorter-period words at prime-power lengths, cancel a unit,
  and combine the congruences with CRT. Counting units gives the totient
  product formula without inclusion–exclusion. Exercises 8–16 have solutions.
  Chapter 8 revisits Euler through Lagrange and the unit-permutation proof.
- Sections 7.1–7.2 introduce multiplicative functions, divisor counts and
  sums, Dirichlet convolution, the gcd proof of the totient divisor-sum
  identity, and Möbius inversion. Applications recover the totient product
  and count primitive and all necklaces. Section 7.3 is a bonus treatment
  of finite posets, incidence algebras, inclusion–exclusion, partition
  coefficients, products of orders, and the local-finiteness condition.
- Bonus Section 7.4 connects Möbius inversion with interpolation and
  Fourier inversion. Lagrange selectors at roots of unity give the discrete
  inverse transform, with explicit signs and normalization; polynomial CRT
  explains cyclic convolution. Worked examples use complex fourth roots and
  the prime field with five elements. Chapter 7, Exercises 1–19 have solutions.
- Notebook 6 follows these additions independently. It checks divisor sums,
  primitive periods against enumerated words, both poset inverses, partition
  counts, exact Gaussian-rational interpolation, and all 625 four-point
  transforms over the prime field with five elements.
- Chapter 6 also derives `(a+b)^p = a^p + b^p` in the prime field directly
  from Fermat. Chapter 9 distinguishes this equality of values
  from the formal polynomial identity, whose binomial proof allows
  substitution in extension fields.
- Appendix D develops the four finite-fields lectures in book form. It
  starts with rings, units, fields, prime characteristic, vector spaces,
  a full exchange proof of well-defined dimension, and prime-power
  cardinalities. Explicit quadratic-extension arithmetic follows.
  The multiplicative group is proved cyclic by combining prime-power
  orders, using the polynomial root bound.
- The same appendix proves existence and uniqueness up to isomorphism
  of every Galois field `GF(p^n)`. Root adjunction by polynomial Euclid
  supplies a splitting extension; the distinct roots of `X^(p^n)-X`
  form a field. A primitive element and its minimal polynomial give
  the uniqueness proof without assuming the general uniqueness theorem
  for splitting fields or the fundamental theorem of Galois theory.
  It distinguishes a unique isomorphism class from a unique isomorphism.
- Counts of GL and SL, Frobenius, all finite-field automorphisms, and
  existence and uniqueness of subfields lead to the existing Fibonacci
  period computations. The primes 2 and 5 are treated separately.
  A four-node diagram displays the subfields of the 64-element field.
- A final bonus section proves Wedderburn's little theorem: every finite
  division ring is a field. It develops conjugacy classes and the class
  equation, proves the needed cyclotomic integrality, divisibility, and
  size lemmas, then gives Witt's argument. Centralizers are treated as
  division rings, without assuming their commutativity. References include
  Witt's original paper, Weil's *Basic Number Theory*, Chapter I, §1, and
  Milne's field-theory notes. There are 24 exercises with solutions,
  retaining the original six extension/Fibonacci exercises as 1–6.
  This appendix remains an optional route following Chapters 4, 6, 8 and 9.
- Editable sources are `chapters/finite_fields.tex` (the main route and
  exercises), `chapters/finite_field_foundations.tex`,
  `chapters/finite_field_structure.tex`, and
  `chapters/finite_division_rings.tex`; the worked answers are in
  `chapters/solutions.tex`.
- Notebook 2 follows the same order: extended gcd, congruences, CRT,
  interpolation, reversible pairs, necklaces, and Euler, followed by clearly marked
  optional extension and exact-period sections. All computations use exact
  arithmetic and include mathematical checks.
