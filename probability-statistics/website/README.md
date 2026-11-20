# Chance, Data, and Decisions — interactive course

This site is the interactive companion to the probability and statistics course packet.

It includes ten browser-based labs, the expanded printable PDF edition,
a student assessment library, an individual-project guide, four Python notebooks, and a SageMath
exchangeability notebook. The site uses the OpenAI Sites starter runtime.

The twelve-chapter PDF includes hypothesis testing, Student’s t and chi-square
methods, and an optional exchangeability capstone:
de Finetti's Bernoulli representation, a shared hidden coin, Pólya's urn,
random limiting frequencies, finite counterexamples, and nine exercises.
The optional proof connects finite sampling to the birthday-collision
bound. A short Chapter 3 preview prepares the distinction from independence.
The core Python labs are joined by an exchangeability lab and Sage notebook.

Section 11.2 of the PDF distinguishes p-values, exact-data likelihoods, and
posterior hypothesis probabilities. Its Bayes' rule examples compare priors
and distinguish an exact count from a threshold report. Link directly with
`/course-packet.pdf#nameddest=subsection.11.2.1`.

The early-course labs cover permutations and combinations, Pascal's triangle,
cardinality and probabilistic inclusion-exclusion, and the birthday paradox.
The birthday model assumes independent, uniformly distributed birthdays;
its simulation is compared with the exact product formula.

The foundations reading section links directly into Chapters 1, 2, and 4
of the PDF. It covers elementary counting and the binomial theorem,
probability spaces built from events and weights, full birthday and
derangement arguments, and random variables with concrete threshold events.
The `#expectation` reading link leads to finite weighted averages, linearity,
indicators, variance, independent sums, and 18 core discrete exercises with worked
answers. It now also develops records, inversions, spaghetti loops under a
uniform free-end matching model, and random cuts, with five further exercises.
The `#distributions` link continues with uniform, Bernoulli, binomial,
and hypergeometric examples; geometric and Poisson laws follow. The
`#coupon-collector` reading link leads to geometric stages, harmonic numbers,
the expected collection time and its variance, completion deadlines, and unequal
type probabilities with exact subset formulas, a missing-set recursion, and
rare-type bounds. A full Poissonization section derives independent type counts,
exponential clocks, the clock-versus-count variance correction, and explicit
de-Poissonization bounds. It proves uniform probabilities minimize the mean and
includes an optional completion-window limit. Further distribution examples
derive negative-binomial success waits, gamma arrival times, and beta order
statistics; normal approximations are distinguished from exact sampling laws.
Chapter 5 has 27 exercises with worked solutions. Existing PDF section
destinations and original exercise numbers are preserved. Continuous models
and the additional named-law derivations are marked as later or enrichment reading.

Appendix A is a calculus refresher with worked examples and 18 exercises
with answers. It covers limits, derivatives, likelihood optimization,
definite and improper integrals, substitution, integration by parts,
series, and Taylor error bounds. Its applications justify the birthday
approximation and the derangement limit and rounding formula. The homepage
links to it at `#calculus`; the editable source is
`../book/chapters/calculus_refresher.tex`. Keep `public/course-packet.pdf`
identical to `../book/chance_data_decisions.pdf` after rebuilding.

`public/problem-set-02.pdf` and `public/problem-set-03.pdf` are student
handouts. Instructor editions are stored in `private/` and served through
the authenticated instructor library.

## Expanded laws of large numbers

The `/laws-of-large-numbers` web lesson expands the brief Chapter 7 discussion.
It compares twelve versions, four convergence modes, iid integrability versus
variance assumptions, nonidentical and pairwise-independent observations,
martingale differences, ergodicity, triangular arrays, weights, and a uniform
law. Worked examples distinguish infinite variance, Cauchy failure, a weak law
without a strong law, and the shared hidden coin. Three seeded trajectories and
80 repeated experiments contrast paths with fixed-time errors. Nine exercises
have worked answers. The downloadable book PDF is unchanged.

## Individual probability projects

`/projects` is the student-facing project page, linked from the homepage and
the assessment library. It offers nine individual projects, mathematical
requirements, suggested milestones, a proposed 100-point rubric, and six
version-pinned datasets. The guide, rubric, and checked dataset manifest are
downloadable from `public/projects/`.

`content/projects.json` supplies the web summaries. Keep these aligned with
the canonical documents in `../projects/`; copy the rebuilt PDFs and manifest
into `public/projects/` after changes. Dates, course weights, and the number of
projects remain instructor choices; the page explicitly labels suggestions.

## Local development

Run `npm run dev` and open the printed local URL. Run `npm run build` for a deployment build.

For a repeatable browser preview, run `npm run preview:check` with Obscura on
`PATH` (or set `OBSCURA_BIN` to its executable). The command starts a temporary
loopback-only server, captures the new chapters and callouts at desktop and
phone widths, checks the rendered DOM and border widths, and stops its server.
Screenshots and `report.json` are written to the ignored
`outputs/browser-preview/` directory; inspect the screenshots as well as the
automated results. The mobile menu capture includes a real button click.
On this page, Obscura 0.2.5's font and sticky-header rendering differ from
Chrome's. Use these captures for DOM and layout checks, and Chrome for the
final visual comparison; do not change the site merely to match a renderer
artifact. Desktop Chrome inspection was also completed on 2026-11-17.

Obscura blocks private-network addresses by default. This helper uses the
documented `--allow-private-network` flag only for its preview subprocesses;
it does not change global MCP settings. The flag is required even when the
local website itself is healthy. If the built-in browser reports "browser
access host is unavailable", that is a separate browser-connection failure;
the Obscura command works independently of that connection. See the
[Obscura local-development documentation](https://github.com/h4ckf0r0day/obscura#testing-against-localhost--lan-dev-servers).

## Problem sets, quizzes, and instructor editions

`/assessments` lists the student PDFs; `/instructors` requires the shared
instructor password. Configure `INSTRUCTOR_PASSWORD` as a Sites secret (or in
an ignored local `.env` file). An empty value keeps access closed. Instructor
PDFs live in `private/` and are served only after a server-side session check.
See [setup and maintenance](../../docs/instructor-access.md).
