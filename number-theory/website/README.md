# Patterns, Proofs, and Primes — interactive companion

The number theory course website runs on
[vinext](https://github.com/cloudflare/vinext), with optional Cloudflare D1 and
Drizzle support. Reuse the existing Site in .openai/hosting.json and preserve
its public audience and numbertheoryintro.dimensionreducers.ai custom domain.

Chapter 3 of the downloadable book introduces linear fractional transformations,
matrix composition and convergents. Chapter 5 applies them to prefix conjugation,
the Lagrange and Galois theorems, and period reversal. The continued-fraction lab
links to the fixed-point argument in Section 5.2. The editable book lives in
`../book/`. The 251-page web edition in `public/course-packet.pdf` must match
`../book/patterns_proofs_primes.pdf`. The [renumbering record](../book/RENUMBERING.md)
maps the former chapter, section and exercise numbers to this edition.

Section 5.5 proves the exact complete-quotient remainder
identity, the period-parity rule, the palindrome before the final `2a_0`,
and generation of every positive solution. Section 5.6 follows the reduction of
Archimedes' cattle problem to Pell and its extra divisibility condition,
with a reference to Vardi's exposition. The first book notebook supplies exact
integer calculations, including verification of the 206,545-digit total.

Chapter 4 now emphasizes extended gcd, constructive CRT, its connection to
Lagrange interpolation, and Fibonacci periodicity via reversible pairs.
The modular lab displays an integer Bézout certificate for the chosen step
and explains whether it has an inverse. Chapter 6 and Notebook 2 extend the
necklace argument from length 9 to prime powers, then use CRT to prove
Euler's theorem and the totient product formula without inclusion–exclusion.
The necklace lab links this argument and distinguishes the sum formula over
the prime field from the polynomial identity that holds
in extensions. Optional Appendix D now develops rings, characteristic,
bases and dimension, quadratic extensions, cyclic multiplicative groups,
and existence and uniqueness of finite fields up to isomorphism. Matrix
counts, Frobenius, automorphisms, and subfields lead to Fibonacci periods.
A final bonus proves that every finite division ring is a field using
Witt's cyclotomic argument. It has 24 exercises with solutions. Notebook 2 follows
the same teaching order and also runs in standard Python; its marked `.sage`
source is converted and mirrored by `scripts/sync-notebooks.py`.

Sections 7.1–7.4 cover multiplicative functions and Möbius inversion,
then bonus treatments of posets, inclusion–exclusion, incidence algebras,
and Fourier inversion as interpolation at roots of unity. Notebook 6 checks
the counts and both kinds of inversion using exact arithmetic in SageMath
or standard Python. The Sage gallery at `/#sage` links all twelve notebooks and a full-size figure
from each. Labs 10–12 add finite groups, Ford circles, and Bresenham’s digital
lines. Individual cards have stable links such as `/#sage-11`. The instructions
in `../book/README.md` regenerate the gallery from executed notebooks.

Chapter 11 develops quadratic reciprocity through Zolotarev's illustrated
CRT grids, Eisenstein's lattice rectangle, and canonical Gauss sums.
The exact phase is proved for all odd moduli by Schur's Fourier-matrix
argument before CRT yields reciprocity. Jacobi symbols, the supplements,
a factoring-free algorithm with proof and trace, and 21 exercises with
solutions complete the chapter. Notebook 7 runs in SageMath or standard
Python. It carries Jacobi descent into a complete Solovay–Strassen test,
compares bases 2 and 5 for 561, and counts the bases that pass. The homepage links
the chapter (`chapter.11`) and algorithm (`section.11.7`) directly and lists
all fourteen chapters in book order, ending with Capstone studio.

Chapters 12–13 cover primality testing and factoring, then a separate treatment
of RSA and Bitcoin proof of work. The homepage links both chapter destinations
and provides Notebooks 8–9 as `.ipynb` and `.sage` downloads. The chapters add
32 exercises with worked solutions, a proved Solovay–Strassen half-bound,
Miller–Rabin with its quarter-bound explicitly quoted, Lucas certificates,
three elementary factoring methods, and an elliptic-curve preview. The
cryptography notebook verifies a small RSA key on every residue and checks
the actual Bitcoin genesis header, alongside a bounded toy hash puzzle.
The new scripts also run in standard Python. No additional browser lab or
dependency is required for these downloadable modules.

Two expanded lecture PDFs accompany Chapters 12–13. The homepage anchor
`#primality-cryptography-lectures` links the student decks under
`public/lectures/primality-cryptography/`. They have 42 and 44 main slides,
plus 3 optional extensions each (45 and 47 PDF pages). Each expanded route
has a suggested 100-minute allocation and a 21-slide, 50-minute selection.
The canonical PDFs, presenter
notes, editable LaTeX, and build script live in
`../lectures/primality-cryptography/`; only the two slide PDFs are copied to
the public assets. After rebuilding them, refresh these two copies together.

## Pythagorean triples and descent

The `/pythagorean-descent` web lesson classifies primitive triples, includes an
interactive parameter explorer, proves `x^4+y^4=z^2` impossible by descent on z,
and proves the cubic Fermat case through Eisenstein integers and descent on a
prime exponent. It supplies prerequisites, explicit proof details, eight
exercises with answers, and primary exposition links. `descent-math.mjs` contains
the exact small-integer arithmetic used by the interactive component and tests.
This lesson is a web supplement; the existing book PDF is unchanged.

## Public teaching demo

The homepage links to `/demo`, a standalone tour of Ford circles, Bresenham’s pixel lines, and a 50-minute necklace lesson. The ZIP at `/demo-assets/patterns-proofs-and-primes-demo.zip` includes the complete manuscript, the overview and class plan, three Sage notebooks, and both browser interactives. Extract it and open `START-HERE.html` to run the tour offline.

From the number theory course directory, run `python3 book/outreach/build-demo.py` after editing the tour or its source materials. The `--check` option verifies every archive member and the public PDF and cover copies. The overview’s editable source is `book/outreach/course-demo-overview.tex`.

## Problem sets, quizzes, and instructor editions

`/assessments` lists the student PDFs; `/instructors` requires the shared
instructor password. Configure `INSTRUCTOR_PASSWORD` as a Sites secret (or in
an ignored local `.env` file). An empty value keeps access closed. Instructor
PDFs live in `private/` and are served only after a server-side session check.
See [setup and maintenance](../../docs/instructor-access.md).

Problem Set 3 covers totients, multiplicative functions, divisor inversion,
necklaces, and squarefree counts (8 problems, 100 points, plus a challenge).
Problem Set 4 is optional enrichment on posets, partition counts,
roots-of-unity interpolation, and cyclic convolution (6 problems, 80 points,
plus a challenge). Both include separate student and instructor editions;
their editable sources live in `../problem-sets/problem-set-03/` and
`../problem-sets/problem-set-04/`. The catalog and PDF copies are maintained
by `scripts/sync-assessments.py` from the repository root.

## Prerequisites

- Node.js `>=22.13.0`

## Quick Start

```bash
npm install
npm run dev
npm run build
```

This starter does not use `wrangler.jsonc`.

## Included Shape

- edit site code under `app/`
- `.openai/hosting.json` declares optional Sites D1 and R2 bindings
- `vite.config.ts` simulates declared bindings for local development
- `db/schema.ts` starts intentionally empty
- `examples/d1/` contains an optional D1 example surface
- `drizzle.config.ts` supports local migration generation when needed

## Workspace Auth Headers

OpenAI workspace sites can read the current user's email from
`oai-authenticated-user-email`.

SIWC-authenticated workspace sites may also receive
`oai-authenticated-user-full-name` when the user's SIWC profile has a non-empty
`name` claim. The full-name value is percent-encoded UTF-8 and is accompanied by
`oai-authenticated-user-full-name-encoding: percent-encoded-utf-8`.

Treat the full name as optional and fall back to email when it is absent:

```tsx
import { headers } from "next/headers";

export default async function Home() {
  const requestHeaders = await headers();
  const email = requestHeaders.get("oai-authenticated-user-email");
  const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
  const fullName =
    encodedFullName &&
    requestHeaders.get("oai-authenticated-user-full-name-encoding") ===
      "percent-encoded-utf-8"
      ? decodeURIComponent(encodedFullName)
      : null;

  const displayName = fullName ?? email;
  // ...
}
```

## Optional Dispatch-Owned ChatGPT Sign-In

Import the ready-to-use helpers from `app/chatgpt-auth.ts` when the site needs
optional or required ChatGPT sign-in:

- Use `getChatGPTUser()` for optional signed-in UI.
- Use `requireChatGPTUser(returnTo)` for server-rendered pages that should send
  anonymous visitors through Sign in with ChatGPT.
- Use `chatGPTSignInPath(returnTo)` and `chatGPTSignOutPath(returnTo)` for
  browser links or actions.
- Pass a same-origin relative `returnTo` path for the destination after sign-in
  or sign-out. The helper validates and safely encodes it.
- Mark protected pages with `export const dynamic = "force-dynamic"` because
  they depend on per-request identity headers.

Dispatch owns `/signin-with-chatgpt`, `/signout-with-chatgpt`, `/callback`, the
OAuth cookies, and identity header injection. Do not implement app routes for
those reserved paths. Routes that do not import and call the helper remain
anonymous-compatible.

SIWC establishes identity only; it does not prove workspace membership. Use the
Sites hosting platform's access policy controls for workspace-wide restrictions,
or enforce explicit server-side membership or allowlist checks.

Use SIWC for account pages, user-specific dashboards, saved records, and write
actions tied to the current ChatGPT user. Leave public content anonymous.

## Useful Commands

- `npm run dev`: start local development
- `npm run build`: verify the vinext build output
- `npm test`: build the course site and verify its rendered lessons, nine browser labs, twelve illustrated Sage notebooks, protected instructor downloads, metadata, and PDF asset
- `npm run db:generate`: generate Drizzle migrations after schema changes

## Learn More

- [vinext Documentation](https://github.com/cloudflare/vinext)
- [Drizzle D1 Guide](https://orm.drizzle.team/docs/get-started/d1-new)
