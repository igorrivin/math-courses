# %% [markdown]
# # Quadratic reciprocity and Jacobi symbols
#
# Companion to Chapter 11 and the Solovay–Strassen test in Chapter 12 of
# *Patterns, Proofs, and Primes*. Begin with the symbol and square tables.
# The grid, lattice, and Gauss-sum experiments can be read independently.
# The final experiment uses the same symbol to test an unknown integer.
# Run from the first cell in SageMath or standard Python 3.8 or later.
# The symbol algorithm uses no factoring or primality routine.
# The grid and floor counts are exact. Complex Gauss sums below are
# floating-point illustrations of a theorem proved in the book.

# %% [markdown]
# ## A question you can answer by hand
#
# Is 3 a square modulo 7? Square the nonzero residues, discard repeats,
# and look for 3 in your list. Now reverse the question. Is 7 a square
# modulo 3? Try the same reversal with 5 and 7 before running the cell.

# %%
for modulus in (3, 5, 7, 19):
    squares = sorted({x * x % modulus for x in range(1, modulus)})
    print(f"Nonzero squares modulo {modulus}: {squares}")

# %% [markdown]
# The pair 3, 7 gives opposite answers. The pair 5, 7 gives two
# nonsquares. Only the first pair has both primes equal to 3 modulo 4.
# This is the sign in quadratic reciprocity.
#
# Write $(a/p)$ for the Legendre symbol. To calculate $(7/19)$,
# reverse the two primes and reduce 19 modulo 7. The sign changes, giving $-(5/7)$. Reverse once more.
# $(5/7)=(7/5)=(2/5)=-1$. The two minus signs cancel.
# Find the square 7 in the last line of the table, then find a root
# by hand.
#
# ## Jacobi descent
#
# The next function applies these sign rules to any positive odd
# denominator. It divides out powers of 2, interchanges the odd
# arguments, and replaces the new numerator with its remainder.

# %%
from math import gcd, sqrt, tau
from cmath import exp
from operator import index
from secrets import randbelow


def jacobi(a, n):
    if n <= 0 or n % 2 == 0:
        raise ValueError("n must be a positive odd integer")
    a %= n
    sign = 1
    while a:
        while a % 2 == 0:
            a //= 2
            if n % 8 in (3, 5):
                sign = -sign
        if a % 4 == n % 4 == 3:
            sign = -sign
        a, n = n % a, a
    return sign if n == 1 else 0


def legendre_for_prime(a, p):
    """Euler's criterion. The caller must know that p is an odd prime."""
    if p < 3 or p % 2 == 0:
        raise ValueError("p must be an odd prime")
    r = pow(int(a), int((p - 1) // 2), int(p))
    return 0 if r == 0 else (1 if r == 1 else -1)


for a, n in [(1001, 9907), (12345, 67891), (-17, 101),
             (2, 15), (2, 9), (6, 15), (0, 9), (0, 1)]:
    print(f"Jacobi({a}, {n}) = {jacobi(a, n)}")
assert jacobi(31, 103) == legendre_for_prime(31, 103) == -1

# %% [markdown]
# ## Square tables and the limits of a Jacobi symbol
#
# For a prime denominator, compare against the actual square residues.
# For a composite denominator, a symbol of +1 can lose information.
# Explain why both composite examples below fail already modulo 3.

# %%
for p in [3, 5, 7, 11, 13, 17, 19, 23, 29, 31]:
    nonzero_squares = {x * x % p for x in range(1, p)}
    assert len(nonzero_squares) == (p - 1) // 2
    for a in range(-p, 2 * p):
        expected = 0 if a % p == 0 else (1 if a % p in nonzero_squares else -1)
        assert jacobi(a, p) == legendre_for_prime(a, p) == expected

for n in [9, 15]:
    assert jacobi(2, n) == 1
    assert 2 not in {x * x % n for x in range(n)}
print("Prime square tables agree; Jacobi +1 need not mean a square.")

# %% [markdown]
# ## Zolotarev: rows, columns, and the CRT diagonal
#
# Cell (i, j) is in row i and column j, starting at zero.
# D[i][j] is the unique integer between 0 and pq-1 with residues i and j.
# Reconstruct the 3 by 7 illustration. Locate 0, 1, 2, 3 in D and
# explain the diagonal step and wrap. Then try 3 by 5.

# %%
def crt_grids(p, q):
    p, q = int(p), int(q)
    if p < 2 or q < 2 or gcd(p, q) != 1:
        raise ValueError("p and q must be coprime integers greater than 1")
    row = [[q * i + j for j in range(q)] for i in range(p)]
    column = [[i + p * j for j in range(q)] for i in range(p)]
    ep, eq = q * pow(q, -1, p), p * pow(p, -1, q)
    diagonal = [[(ep * i + eq * j) % (p * q) for j in range(q)]
                for i in range(p)]
    return row, column, diagonal


def permutation_sign(permutation):
    """Compute a permutation's sign by its disjoint cycles."""
    size = len(permutation)
    if sorted(permutation) != list(range(size)):
        raise ValueError("Expected a permutation of 0, ..., size-1")
    seen, cycles = set(), 0
    for start in range(size):
        if start in seen:
            continue
        cycles += 1
        j = start
        while j not in seen:
            seen.add(j)
            j = permutation[j]
    return -1 if (size - cycles) % 2 else 1


def filling_permutation(first, second):
    """Map each label of first to the label in the same cell of second."""
    result = [0] * (len(first) * len(first[0]))
    for first_row, second_row in zip(first, second):
        for a, b in zip(first_row, second_row):
            result[a] = b
    return result


for name, grid in zip(["R", "C", "D"], crt_grids(3, 7)):
    print(name)
    for row in grid:
        print(" ".join(f"{x:2d}" for x in row))

for p, q in [(3, 5), (3, 7), (7, 11), (5, 13)]:
    row, column, diagonal = crt_grids(p, q)
    rd = permutation_sign(filling_permutation(row, diagonal))
    cd = permutation_sign(filling_permutation(column, diagonal))
    rc = permutation_sign(filling_permutation(row, column))
    assert rd == jacobi(q, p)
    assert cd == jacobi(p, q)
    assert rc == rd * cd == (-1) ** (((p - 1) // 2) * ((q - 1) // 2))
    print(f"Grid {p} by {q}: signs R-to-D={rd}, C-to-D={cd}, R-to-C={rc}")

# %% [markdown]
# ## Eisenstein: count each side of the line
#
# Filled and open points in the book represent two exact integer counts.
# Show why no point is on the line for coprime odd p and q. Then explain
# why oddness of the multiplier is needed in the floor-sum lemma.

# %%
def floor_sum(p, q):
    return sum(q * x // p for x in range(1, (p + 1) // 2))


for p, q in [(7, 11), (5, 13), (3, 7)]:
    below, above = floor_sum(p, q), floor_sum(q, p)
    assert below + above == (p - 1) * (q - 1) // 4
    assert (-1) ** below == jacobi(q, p)
    assert (-1) ** above == jacobi(p, q)
    print(f"p={p}, q={q}: {below} below and {above} above")

# %% [markdown]
# ### Read the two floor sums as areas of dots
#
# Use $p=11$ and $q=17$. Count the solid dots column by column and the hollow dots row by row. The line cannot meet a dot inside this rectangle. Explain how interchanging $p$ and $q$ exchanges the two counts.

# %%
# Website preview
import sys
from importlib.util import find_spec

if "ipykernel" in sys.modules and find_spec("matplotlib") is not None:
    import matplotlib.pyplot as plt
    p, q = 11, 17
    fig, ax = plt.subplots(figsize=(7,4),layout="constrained")
    for below in (True,False):
        pts = [(x,y) for x in range(1,(p+1)//2) for y in range(1,(q+1)//2)
               if (p*y < q*x) == below]
        assert len(pts) == (floor_sum(p,q) if below else floor_sum(q,p))
        xs,ys = zip(*pts)
        ax.scatter(xs,ys,s=55,facecolors="#1e7775" if below else "none",
                   edgecolors="#1e7775" if below else "#a44f36",
                   label=f"{len(pts)} {'below' if below else 'above'}")
    ax.plot([0,(p-1)/2+0.4],[0,(q/p)*((p-1)/2+0.4)],color="#24444a",lw=1.3)
    ax.set(xlim=(0.5,(p-1)/2+0.5),ylim=(0.5,(q-1)/2+0.5),xticks=range(1,(p+1)//2),
           yticks=range(1,(q+1)//2),xlabel="x",ylabel="y",title="Eisenstein’s lattice rectangle")
    ax.legend(frameon=False)
    plt.show()

# %% [markdown]
# ## Canonical Gauss sums: the positive exponential matters
#
# Use exp(+2 pi i/n) and the positive real square root of n.
# The theorem applies to composite odd n as well as primes. Its proof
# uses no numerical approximation. The tolerance here is only for this
# floating-point demonstration, not an equality test in a proof.

# %%
def gauss_sum(a, n):
    return sum(exp(1j * tau * ((a * x * x) % n) / n) for x in range(n))


for n in [3, 5, 7, 9, 15, 21, 25]:
    observed = gauss_sum(1, n)
    expected = sqrt(n) * (1 if n % 4 == 1 else 1j)
    assert abs(observed - expected) < 1e-10
    print(f"G({n}) = {observed.real:.8f} + {observed.imag:.8f}i")

for p, q in [(3, 5), (3, 7), (5, 13)]:
    assert abs(gauss_sum(1, p * q) - gauss_sum(q, p) * gauss_sum(p, q)) < 1e-10

# %% [markdown]
# ## From reciprocity to a test for primality
#
# Suppose someone hands you 341 and says it is prime. Base 2 looks promising
# for Fermat's test because $2^{10}=1024=3\cdot341+1$. In particular
# $2^{340}$ leaves remainder 1. Euler's criterion for a prime would also
# prescribe the halfway remainder. Since $341\equiv5\pmod8$, reciprocity's
# supplement gives $(2/341)=-1$. What remainder will $2^{170}$ give?
#
# One round computes the Jacobi symbol by the descent at the top of this
# notebook. A zero symbol for a base between 1 and $n-1$ already proves
# compositeness. Otherwise compare the modular power with the sign reduced
# modulo $n$. The three-argument `pow` performs repeated squaring.
# Factorization and primality oracles are unnecessary. Call the single-round
# function to replay a witness, or the randomized function for independent,
# uniform samples with replacement.

# %%
def solovay_strassen_round(n, a):
    """Test one base of an odd candidate n >= 3."""
    n, a = index(n), index(a)
    if n < 3 or n % 2 == 0 or not 1 <= a < n:
        raise ValueError("Require odd n >= 3 and 1 <= a < n")
    sign = jacobi(a, n)
    if sign == 0:
        return False
    return pow(a, int((n - 1) // 2), n) == sign % n


def solovay_strassen(n, rounds=12):
    """True for a probable prime, False for a definite nonprime."""
    n, rounds = index(n), index(rounds)
    if rounds < 1:
        raise ValueError("Use at least one round")
    if n in (2, 3):
        return True
    if n < 2 or n % 2 == 0:
        return False
    for _ in range(rounds):
        a = 1 + randbelow(int(n - 1))
        if not solovay_strassen_round(n, a):
            return False
    return True

# %% [markdown]
# Predict the last column before running the cell. For 9 at base 3 the
# symbol and the power are both zero. For 561, try bases 2 and 5 on the
# same candidate. Which answer settles the question?

# %%
print("  n   a  Jacobi  power   passes")
for n, a, expected in [(29, 2, True), (9, 3, False), (341, 2, False),
                       (561, 2, True), (561, 5, False)]:
    sign = jacobi(a, n)
    residue = pow(int(a), int((n - 1) // 2), int(n))
    passed = solovay_strassen_round(n, a)
    print(f"{n:3} {a:3} {sign:7} {residue:6} {str(passed):>8}")
    assert passed == expected

assert all(solovay_strassen_round(29, a) for a in range(1, 29))
passing = [a for a in range(1, 561) if solovay_strassen_round(561, a)]
print(len(passing), "of 560 bases pass for 561.")
assert len(passing) == 80
assert [solovay_strassen(n, rounds=4) for n in (-7, 0, 1, 2, 3, 28, 29)] == [
    False, False, False, True, True, False, True]

# %% [markdown]
# The witness 2 settles 341. For 561 the base 2 passes, and the base 5
# exposes it. Exactly $80/560=1/7$ of the bases pass for this particular
# composite. Two independent uniform draws both pass with probability
# $1/49$. The theorem in Section 12.3 gives the universal upper bound
# $2^{-k}$ for $k$ such rounds on any fixed odd composite.
# Try `solovay_strassen(561, rounds=1)` several times, then compare with
# replaying `solovay_strassen_round(561, 2)` several times.
#
# ## Try your own candidate
#
# Choose an odd candidate of at least 3 and a base from 1 to one less
# than the candidate. Change the first two assignments. The single-base verdict
# can be repeated exactly. The last line makes four fresh uniform
# draws, so its result can change when you run the cell again.

# %%
candidate = 561
base = 5
sign = jacobi(base, candidate)
power = pow(int(base), int((candidate - 1) // 2), int(candidate))
print(f"Base {base}: Jacobi symbol {sign}, halfway power {power}.")
if solovay_strassen_round(candidate, base):
    print("This base passes.")
else:
    print("This base proves the candidate is composite.")
verdict = "probable prime" if solovay_strassen(candidate, rounds=4) else "composite"
print(f"Four random rounds for {candidate}: {verdict}.")

# %% [markdown]
# ## Further investigation
#
# 1. Add a trace to jacobi and reproduce the table for (1001, 9907).
# 2. Count inversions directly and compare with the cycle-based sign.
# 3. Test generalized Zolotarev on all residues modulo 9 and 15, for
#    each multiplier coprime to the modulus. Explain why the permutation
#    on units alone is the wrong one. The book proves the general result.
# 4. For n = p^2 with p = 3, 5, 7, or 11, collect the passing bases
#    and reduce them modulo p. How often does each nonzero residue occur?
#    This is a starting experiment for Capstone L.
# 5. Compare Jacobi descent and Euler's criterion on larger known primes.
#    Distinguish arithmetic rounds from bit operations when discussing time.
