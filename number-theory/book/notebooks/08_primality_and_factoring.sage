# %% [markdown]
# # Primality, certificates, and factoring
#
# Companion to Chapter 12 of *Patterns, Proofs, and Primes*.
# Run from the first cell in SageMath or standard Python 3.8 or later.
# These small teaching implementations distinguish a failed search,
# a probable prime, a proof of primality, and a proper factor.
# All computations below are exact; the rho runtime discussion is heuristic.

# %%
from math import gcd, isqrt
from secrets import randbelow
from operator import index


def mod_power(a, e, n):
    if e < 0 or n < 2:
        raise ValueError("Require e >= 0 and n >= 2")
    result, base = 1, a % n
    while e:
        if e % 2:
            result = result * base % n
        base = base * base % n
        e //= 2
    return result


def trial_prime(n):
    """Complete trial division: only suitable for our small oracle inputs."""
    n = int(n)
    if n < 2:
        return False
    return all(n % d for d in range(2, isqrt(n) + 1))


def jacobi(a, n):
    """Chapter 11's factoring-free descent."""
    a, n = int(a), int(n)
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


assert mod_power(7, 181, 1000) == 7
for n in range(2, 101):
    for a in range(-4, 12):
        for e in range(20):
            assert mod_power(a, e, n) == pow(int(a), int(e), int(n))
print("Repeated squaring agrees with built-in modular exponentiation.")

# %% [markdown]
# ## A necessary condition can be too weak
#
# A Fermat failure proves compositeness. Passing one base need not prove
# primality. The Carmichael number 561 passes every unit base.
# Explain why the last assertion follows from CRT, independently of the loop.

# %%
assert 341 == 11 * 31
assert mod_power(2, 340, 341) == 1
units_561 = [a for a in range(1, 561) if gcd(a, 561) == 1]
assert len(units_561) == 320
assert all(mod_power(a, 560, 561) == 1 for a in units_561)
print("341 fools base 2; 561 fools all 320 unit bases in Fermat's test.")

# %% [markdown]
# ## Solovay--Strassen and Miller--Rabin rounds
#
# Each function returns True for a *passing round*, not for a proof of
# primality. We choose bases in 1,...,n-1, exactly as in the book's bounds.
# The Solovay–Strassen implementation from Notebook 7 calls Jacobi descent once.
# A zero symbol rejects a nonunit. For a unit, compare its signed symbol modulo
# n with the modular power. The full test samples independent uniform bases.
# Below we also fix bases, so that everyone can replay a passing round and a witness.

# %%
def check_round_inputs(n, a):
    n, a = int(n), int(a)
    if n < 3 or n % 2 == 0 or not 1 <= a < n:
        raise ValueError("Require odd n >= 3 and 1 <= a < n")
    return n, a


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


def miller_rabin_round(n, a):
    n, a = check_round_inputs(n, a)
    if gcd(a, n) != 1:
        return False
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    x = mod_power(a, d, n)
    if x in (1, n - 1):
        return True
    for _ in range(s - 1):
        x = x * x % n
        if x == n - 1:
            return True
        if x == 1:
            return False
    return False


def probable_prime(n, rounds=20):
    """False means not prime; True means passes independent random MR rounds.

    Small inputs 2 and 3 are handled exactly. This is educational code,
    not a complete cryptographic key-generation implementation.
    """
    n, rounds = int(n), int(rounds)
    if rounds < 1:
        raise ValueError("Use at least one round")
    if n in (2, 3):
        return True
    if n < 2 or n % 2 == 0:
        return False
    return all(miller_rabin_round(n, randbelow(n - 1) + 1)
               for _ in range(rounds))


for n, a in [(341, 2), (561, 2), (2047, 2), (2047, 3), (97, 5)]:
    print(n, "base", a, "SS:", solovay_strassen_round(n, a),
          "MR:", miller_rabin_round(n, a))
assert solovay_strassen_round(561, 2) and not solovay_strassen_round(561, 5)
assert not solovay_strassen_round(9, 3)
assert solovay_strassen(97) and not solovay_strassen(100)
assert not miller_rabin_round(341, 2)
assert miller_rabin_round(2047, 2)
assert not miller_rabin_round(2047, 3)

# %% [markdown]
# ## Exhaustive small-base counts
#
# The oracle uses trial division, independently of the two tested methods.
# The count supports the implementation; it does not replace a proof for
# all integers. The book proves the SS half-bound and quotes Rabin's
# quarter-bound. What extra assumption lets k rounds multiply probabilities?

# %%
composites_checked = 0
for n in range(3, 502, 2):
    ss_count = sum(solovay_strassen_round(n, a) for a in range(1, n))
    mr_count = sum(miller_rabin_round(n, a) for a in range(1, n))
    if trial_prime(n):
        assert ss_count == mr_count == n - 1
    else:
        assert 2 * ss_count <= n - 1
        assert 4 * mr_count <= n - 1
        composites_checked += 1
    if n in (9, 15, 45, 341):
        print(n, "passing bases:", ss_count, "SS;", mr_count, "MR")
print("Checked", composites_checked, "odd composites and every prime to 501.")

# %% [markdown]
# ## A complete primality certificate
#
# The factor list is a list of (prime, exponent) pairs for n-1. This small
# checker verifies the listed primes by trial division. For large inputs,
# those primality claims would need their own efficient proofs/certificates.
# A False return says this certificate is invalid, not that n is composite.

# %%
def lucas_certificate(n, a, factors):
    n, a = int(n), int(a)
    if n <= 2:
        return False
    product, seen = 1, set()
    for q, exponent in factors:
        q, exponent = int(q), int(exponent)
        if q in seen or exponent < 1 or not trial_prime(q):
            return False
        seen.add(q)
        product *= q ** exponent
    return (product == n - 1 and mod_power(a, n - 1, n) == 1
            and all(gcd(mod_power(a, (n - 1) // q, n) - 1, n) == 1
                    for q in seen))


assert lucas_certificate(97, 5, [(2, 5), (3, 1)])
assert not lucas_certificate(97, 5, [(2, 5)])  # incomplete factor list
assert not lucas_certificate(97, 1, [(2, 5), (3, 1)])  # wrong order
print("97 certificate:", [mod_power(5, e, 97) for e in (96, 48, 32)])

# %% [markdown]
# ## Three bounded factoring attempts
#
# Fermat and rho return a proper factor or None. None is not a primality
# verdict. The p-1 function returns its raw gcd, so inspect whether it is
# 1, a proper factor, or n. These are first-stage teaching examples.

# %%
def fermat_factor(n, max_steps=1000):
    n, max_steps = int(n), int(max_steps)
    if n < 3 or n % 2 == 0 or max_steps < 1:
        raise ValueError("Require odd n >= 3 and positive max_steps")
    x = isqrt(n)
    if x * x < n:
        x += 1
    for _ in range(max_steps):
        difference = x * x - n
        y = isqrt(difference)
        if y * y == difference:
            factor = x - y
            return factor if 1 < factor < n else None
        x += 1
    return None


def p_minus_one_gcd(n, a=2, bound=5):
    n, a, bound = int(n), int(a), int(bound)
    if n < 3 or bound < 2:
        raise ValueError("Require n >= 3 and bound >= 2")
    initial = gcd(a, n)
    if initial != 1:
        return initial
    exponent = 1
    for k in range(2, bound + 1):
        exponent = exponent * k // gcd(exponent, k)
    return gcd(mod_power(a, exponent, n) - 1, n)


def rho_factor(n, seed=2, c=1, max_steps=1000):
    n, seed, c, max_steps = map(int, (n, seed, c, max_steps))
    if n < 3 or n % 2 == 0 or max_steps < 1:
        raise ValueError("Require odd n >= 3 and positive max_steps")
    x = y = seed % n
    for _ in range(max_steps):
        x = (x * x + c) % n
        y = (y * y + c) % n
        y = (y * y + c) % n
        divisor = gcd(abs(x - y), n)
        if divisor == n:
            return None
        if divisor > 1:
            return divisor
    return None


assert fermat_factor(5959, max_steps=3) == 59
assert fermat_factor(5959, max_steps=2) is None
assert p_minus_one_gcd(299) == 13
assert p_minus_one_gcd(65) == 65
assert rho_factor(8051, max_steps=3) == 97
assert rho_factor(8051, max_steps=2) is None
assert rho_factor(97) is None
for n in (91, 299, 5959, 8051, 97):
    print(n, "Fermat:", fermat_factor(n), "p-1 gcd:", p_minus_one_gcd(n),
          "rho:", rho_factor(n))

# %% [markdown]
# ## The hidden rho orbit
#
# The factor 97 is used only in this retrospective illustration.
# The actual search above uses modulus 8051 throughout.

# %%
x = y = 2
for step in range(1, 4):
    x = (x * x + 1) % 8051
    y = (y * y + 1) % 8051
    y = (y * y + 1) % 8051
    print(step, x, y, gcd(abs(x - y), 8051), "mod 97:", x % 97, y % 97)
assert x % 97 == y % 97 == 95
assert [(v * v + 1) % 97 for v in (2, 5, 26, 95)] == [5, 26, 95, 5]

# %% [markdown]
# ### Where the rho comes from
#
# Reduce the iterates of $x\mapsto x^2+1$ modulo 97 after the factor has been found. Follow the arrow leaving 2. Mark where the tortoise and hare first coincide at the same positive iteration of the algorithm. Why can two distinct residues modulo 8051 have the same position in this picture?

# %%
# Website preview
import sys
from importlib.util import find_spec

if "ipykernel" in sys.modules and find_spec("matplotlib") is not None:
    import matplotlib.pyplot as plt
    positions = {2:(0,0), 5:(1,0), 26:(2,0.65), 95:(2,-0.65)}
    fig, ax = plt.subplots(figsize=(7.3,3.2),layout="constrained")
    for v, pt in positions.items():
        nxt = (v*v+1) % 97
        ax.annotate("",xy=positions[nxt],xytext=pt,arrowprops=dict(
            arrowstyle="-|>",lw=2,color="#385c65",shrinkA=17,shrinkB=17))
        ax.text(*pt,str(v),ha="center",va="center",color="white",weight="bold",
                bbox=dict(boxstyle="circle,pad=0.5",fc="#b65337" if v==95 else "#177477",ec="none"))
    ax.set(xlim=(-0.3,2.35),ylim=(-0.95,0.95),aspect="equal",title="A tail entering a three-cycle modulo 97")
    ax.axis("off")
    plt.show()

# %% [markdown]
# ## Elliptic-curve idea: a failed inverse
#
# This is one doubling calculation, not a full ECM implementation.
# E: y^2 = x^3 + x + 15, P = (2,5), modulus 35.
# Over the hidden field modulo 5, the vertical tangent gives 2P = O.
# Over the field modulo 7, doubling gives the ordinary point (0,6).

# %%
n, A, B, x, y = 35, 1, 15, 2, 5
assert (y * y - x ** 3 - A * x - B) % n == 0
assert gcd(4 * A ** 3 + 27 * B ** 2, n) == 1
denominator = 2 * y
assert gcd(denominator, n) == 5
try:
    pow(int(denominator), int(-1), int(n))
except ValueError:
    print("Cannot invert 10 modulo 35; gcd reveals factor 5.")
else:
    raise AssertionError("10 should not be invertible modulo 35")
slope = (3 * x * x + A) * pow(int(2 * y), -1, 7) % 7
x2 = (slope * slope - 2 * x) % 7
y2 = (slope * (x - x2) - y) % 7
assert (x2, y2) == (0, 6)
print("Modulo 7 the doubled point is", (x2, y2))

# %% [markdown]
# ## Questions to take back to the proof
#
# 1. Why can SS use a factorization in its proof without factoring in its code?
# 2. Why does the certificate check prime factors of n-1, not factors of n?
# 3. Why can a bounded factoring attempt fail on a composite?
# 4. Why is p-1 dividing lcm(1,...,B) stronger than having small prime factors?
# 5. What extra group structure would be needed for a full ECM treatment?
