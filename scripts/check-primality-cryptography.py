#!/usr/bin/env python3
"""Exact, independent small-input checks for the chapters on primality and cryptography.

This checks educational implementations and numerical examples, not general
cryptographic security, the random-oracle model, or heuristic runtimes.
"""
import ast
import contextlib
import io
import math
from pathlib import Path
import re
import runpy

ROOT = Path(__file__).resolve().parents[1]
LABS = ROOT / "number-theory/book/notebooks"
with contextlib.redirect_stdout(io.StringIO()):
    primality = runpy.run_path(str(LABS / "08_primality_and_factoring.sage"))
    crypto = runpy.run_path(str(LABS / "09_rsa_and_proof_of_work.sage"))

# The only printed code block is the executable algorithm students download.
tex = (ROOT / "number-theory/book/chapters/11_primality_factoring.tex").read_text()
printed = re.search(r"\\begin\{verbatim\}\n(.*?)\\end\{verbatim\}", tex, re.S).group(1)
source_tree = ast.parse((LABS / "08_primality_and_factoring.sage").read_text())
function = next(n for n in source_tree.body
                if isinstance(n, ast.FunctionDef) and n.name == "mod_power")
assert ast.dump(ast.parse(printed).body[0]) == ast.dump(function)


def sieve(limit):
    """Independent prime oracle: eliminate multiples rather than test bases."""
    flags = [True] * (limit + 1)
    flags[:2] = [False, False]
    for p in range(2, math.isqrt(limit) + 1):
        if flags[p]:
            for multiple in range(p * p, limit + 1, p):
                flags[multiple] = False
    return flags


def factor_small(n):
    result = []
    d = 2
    while d * d <= n:
        exponent = 0
        while n % d == 0:
            n //= d
            exponent += 1
        if exponent:
            result.append((d, exponent))
        d += 1
    if n > 1:
        result.append((n, 1))
    return result


prime = sieve(1001)
ss, mr = primality["solovay_strassen_round"], primality["miller_rabin_round"]
rounds = composites = 0
for n in range(3, 1002, 2):
    ss_count = mr_count = 0
    for a in range(1, n):
        ss_count += ss(n, a)
        mr_count += mr(n, a)
        rounds += 2
    if prime[n]:
        assert ss_count == mr_count == n - 1, n
    else:
        assert ss_count * 2 <= n - 1, n
        assert mr_count * 4 <= n - 1, n
        composites += 1

# Check actual certificate acceptance against an independently known prime set.
certificate_cases = 0
for n in range(3, 202):
    factors = factor_small(n - 1)
    accepted = [a for a in range(1, n)
                if primality["lucas_certificate"](n, a, factors)]
    assert bool(accepted) == prime[n], (n, accepted)
    certificate_cases += n - 1
assert not primality["lucas_certificate"](97, 5, [(4, 2), (6, 1)])
assert not primality["lucas_certificate"](97, 5, [(2, 4), (2, 1), (3, 1)])

for name in ("solovay_strassen_round", "miller_rabin_round"):
    for n, a in [(1, 1), (2, 1), (4, 1), (9, 0), (9, 9)]:
        try:
            primality[name](n, a)
        except ValueError:
            pass
        else:
            raise AssertionError((name, n, a))
for n in [-11, -1, 0, 1, 4, 100]:
    assert not primality["probable_prime"](n)
for n in [2, 3, 97]:
    assert primality["probable_prime"](n)
try:
    primality["probable_prime"](97, rounds=0)
except ValueError:
    pass
else:
    raise AssertionError("Zero rounds must not yield a probable-prime verdict")

# A factoring failure is allowed; an incorrect reported factor is not.
factor_checks = 0
for n in range(3, 502, 2):
    for name in ("fermat_factor", "rho_factor"):
        d = primality[name](n, max_steps=100)
        if d is not None:
            assert 1 < d < n and n % d == 0 and not prime[n], (name, n, d)
        factor_checks += 1
    d = primality["p_minus_one_gcd"](n)
    assert n % d == 0
    factor_checks += 1

# Exercise answers and the order/gcd mechanism, separately from the notebook.
assert pow(7, 181, 1000) == 7
assert pow(16, 22, 9) == 7
assert [a for a in range(1, 9) if ss(9, a)] == [1, 8]
assert [a for a in range(1, 9) if mr(9, a)] == [1, 8]
assert pow(7, -1, 160) == 23
for m, c in [(42, 15), (11, 88)]:
    assert pow(m, 7, 187) == c and pow(c, 23, 187) == m
assert all(pow(pow(m, 17, 3233), 413, 3233) == m for m in range(3233))
assert math.gcd(32 - 10, 77) == 11 and math.gcd(32 + 10, 77) == 7

# Independently supplied literal header oracle; check lengths and byte order.
literal_header = bytes.fromhex(
    "01000000" + "00" * 32
    + "3ba3edfd7a7b12b27ac72c3e67768f617fc81bc3888a51323a9fb8aa4b1e5e4a"
    + "29ab5f49ffff001d1dac2b7c")
assert crypto["header"] == literal_header
assert len(literal_header) == 80
assert crypto["display_hash"] == (
    "000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f")
assert crypto["genesis_target"] == 65535 * 2 ** 208
assert crypto["mine_toy"](b"anything", zero_bits=0, max_trials=1)[0] == 0
assert crypto["mine_toy"](crypto["prefix"], max_trials=1229)[0] == 1228
for k, satisfies in [(12269, False), (12270, True)]:
    assert (((4095 / 4096) ** k <= 0.05) == satisfies)

print(f"PASS: {rounds:,} primality rounds; {composites} composites; "
      f"{certificate_cases:,} certificate candidates; {factor_checks} factoring attempts.")
print("PASS: printed algorithm, exercise arithmetic, all-residue RSA, "
      "bounded hash search, and exact genesis header/hash/target.")
