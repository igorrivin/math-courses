#!/usr/bin/env python3
"""Independent arithmetic checks for the quadratic reciprocity chapter and its student notebook.

Standard library only. Factoring is used solely by the small-input oracle,
never by the student Jacobi algorithm. Numerical checks illustrate rather
than prove the exact Gauss-sum and Fourier-matrix identities.
"""
import ast
import contextlib
import io
import math
from pathlib import Path
import re
import runpy

ROOT = Path(__file__).resolve().parents[1]
LAB = ROOT / "number-theory/book/notebooks/07_quadratic_reciprocity.sage"
with contextlib.redirect_stdout(io.StringIO()):
    ns = runpy.run_path(str(LAB))
jacobi = ns["jacobi"]
grids = ns["crt_grids"]
sign = ns["permutation_sign"]
permutation = ns["filling_permutation"]
gauss = ns["gauss_sum"]


def factors(n):
    result = []
    d = 3
    while d * d <= n:
        e = 0
        while n % d == 0:
            n //= d
            e += 1
        if e:
            result.append((d, e))
        d += 2
    if n > 1:
        result.append((n, 1))
    return result


def square_symbol(a, p):
    if a % p == 0:
        return 0
    return 1 if any(x * x % p == a % p for x in range(1, p)) else -1


def inverse_count_sign(values):
    inversions = sum(x > y for i, x in enumerate(values) for y in values[i + 1:])
    return (-1) ** inversions


# The book and executable download must teach the same algorithm.
tex = (ROOT / "number-theory/book/chapters/reciprocity_jacobi.tex").read_text()
printed = re.search(r"\\begin\{verbatim\}\n(def jacobi.*?)\\end\{verbatim\}",
                    tex, flags=re.S).group(1)
printed_ast = ast.parse(printed).body[0]
lab_ast = next(node for node in ast.parse(LAB.read_text()).body
               if isinstance(node, ast.FunctionDef) and node.name == "jacobi")
assert ast.dump(printed_ast) == ast.dump(lab_ast), "Printed code differs from lab"

cases = 0
for n in range(1, 402, 2):
    factorization = factors(n)
    tables = {p: {x * x % p for x in range(1, p)} for p, _ in factorization}
    for a in range(-2 * n, 2 * n + 1):
        expected = 1
        for p, e in factorization:
            local = 0 if a % p == 0 else (1 if a % p in tables[p] else -1)
            expected *= local ** e
        actual = jacobi(a, n)
        assert actual == expected, (a, n, actual, expected)
        assert (actual == 0) == (math.gcd(a, n) > 1)
        cases += 1
for invalid in [0, -1, -3, 2, 100]:
    try:
        jacobi(3, invalid)
    except ValueError:
        pass
    else:
        raise AssertionError(f"Accepted invalid denominator {invalid}")

# A large composite denominator, with independently known prime factors;
# its factorization is not passed to jacobi. Euler's criterion is the oracle.
large_n = (2 ** 127 - 1) * (2 ** 61 - 1) ** 2
for a in [-1234567890123456789, 0, 2, 10 ** 70 + 37, 2 ** 61 - 1]:
    expected = 1
    for p, e in [(2 ** 127 - 1, 1), (2 ** 61 - 1, 2)]:
        r = pow(a, (p - 1) // 2, p)
        assert r in (0, 1, p - 1)
        expected *= (0 if r == 0 else 1 if r == 1 else -1) ** e
    assert jacobi(a, large_n) == expected

primes = [3, 5, 7, 11, 13, 17, 19]
grid_cases = 0
for p in primes:
    for q in primes:
        if p == q:
            continue
        row, column, diagonal = grids(p, q)
        assert sorted(x for r in diagonal for x in r) == list(range(p * q))
        for i in range(p):
            for j in range(q):
                assert diagonal[i][j] % p == i
                assert diagonal[i][j] % q == j
        rd, cd, rc = [permutation(a, b) for a, b in
                      [(row, diagonal), (column, diagonal), (row, column)]]
        assert all(rd[x] == cd[rc[x]] for x in range(p * q))
        assert sign(rd) == square_symbol(q, p)
        assert sign(cd) == square_symbol(p, q)
        inversion_count = sum(x > y for i, x in enumerate(rc) for y in rc[i + 1:])
        assert inversion_count == math.comb(p, 2) * math.comb(q, 2)
        assert sign(rc) == inverse_count_sign(rc) == sign(rd) * sign(cd)
        below = [(x, y) for x in range(1, (p + 1) // 2)
                 for y in range(1, (q + 1) // 2) if q * x > p * y]
        above = [(x, y) for x in range(1, (p + 1) // 2)
                 for y in range(1, (q + 1) // 2) if q * x < p * y]
        assert len(below) == ns["floor_sum"](p, q)
        assert len(above) == ns["floor_sum"](q, p)
        assert len(below) + len(above) == (p - 1) * (q - 1) // 4
        assert abs(gauss(1, p * q) - gauss(q, p) * gauss(p, q)) < 1e-9
        grid_cases += 1

# Generalized Zolotarev on all residues, including nonunits.
for n in range(1, 100, 2):
    for a in range(n):
        if math.gcd(a, n) == 1:
            assert sign([a * x % n for x in range(n)]) == jacobi(a, n)

for p in primes:
    for q in range(1, 100, 2):
        if q % p:
            assert (-1) ** ns["floor_sum"](p, q) == square_symbol(q, p)
    for a in range(1, p):
        balanced = [(a * j + (p - 1) // 2) % p - (p - 1) // 2
                    for j in range(1, (p + 1) // 2)]
        assert sorted(abs(b) for b in balanced) == list(range(1, (p + 1) // 2))
        assert (-1) ** sum(b < 0 for b in balanced) == square_symbol(a, p)
        assert abs(gauss(a, p) - square_symbol(a, p) * gauss(1, p)) < 1e-10


def determinant(matrix):
    """Independent numerical determinant by elimination with pivoting."""
    a = [list(row) for row in matrix]
    det = 1
    for col in range(len(a)):
        pivot = max(range(col, len(a)), key=lambda row: abs(a[row][col]))
        if pivot != col:
            a[col], a[pivot] = a[pivot], a[col]
            det = -det
        value = a[col][col]
        det *= value
        for row in range(col + 1, len(a)):
            ratio = a[row][col] / value
            for k in range(col + 1, len(a)):
                a[row][k] -= ratio * a[col][k]
    return det


for n in range(1, 102, 2):
    expected = math.sqrt(n) * (1 if n % 4 == 1 else 1j)
    assert abs(gauss(1, n) - expected) < 1e-9
    if n <= 25:
        from cmath import exp
        f = [[exp(1j * math.tau * ((j * k) % n) / n) / math.sqrt(n)
              for k in range(n)] for j in range(n)]
        assert abs(determinant(f) - 1j ** (n * (n - 1) // 2)) < 1e-10
        for j in range(n):
            for k in range(n):
                observed = sum(f[j][r] * f[r][k] for r in range(n))
                assert abs(observed - int((j + k) % n == 0)) < 1e-10

for a, n, expected in [(1001, 9907, -1), (12345, 67891, -1),
                       (-17, 101, 1), (-2, 17, 1), (-2, 19, 1),
                       (5, 13, -1), (31, 103, -1), (13, 17, 1)]:
    assert jacobi(a, n) == expected

print(f"PASS: {cases:,} small Jacobi cases; large integers and invalid inputs;")
print(f"{grid_cases} CRT grid/reciprocity pairs; balanced residues and floor counts;")
print("generalized Zolotarev; 51 numerical Gauss sums; 13 Fourier determinants;")
print("worked examples; and exact agreement between printed and runnable Jacobi code.")
