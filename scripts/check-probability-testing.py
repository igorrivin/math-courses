#!/usr/bin/env python3
"""Check numerical examples in the hypothesis-testing chapters (requires SciPy)."""

from fractions import Fraction
from itertools import combinations
from math import ceil, comb, isclose, sqrt
from pathlib import Path
from statistics import mean, variance

from scipy import stats


def close(actual, expected, tolerance=5e-5):
    assert isclose(actual, expected, rel_tol=0, abs_tol=tolerance), (actual, expected)


def main():
    tail15 = sum(Fraction(comb(20, k), 2**20) for k in range(15, 21))
    tail14 = sum(Fraction(comb(20, k), 2**20) for k in range(14, 21))
    assert tail15 == Fraction(21700, 1048576)
    assert Fraction(comb(20, 15), 2**20) == Fraction(15504, 1048576)
    assert tail15 < Fraction(5, 100) < tail14
    power = sum(Fraction(comb(20, k) * 7**k * 3**(20-k), 10**20)
                for k in range(15, 21))
    close(float(tail15), stats.binom.sf(14, 20, .5), 1e-14)
    close(float(power), .41637)
    close(float(2 * tail15), .04139)
    close(sqrt(float(tail15 * (1-tail15)) / 2000), .00318)
    close(sqrt(float(power * (1-power)) / 2000), .01102)

    # Compare the exact-data and coarsened-report Bayesian calculations.
    null_mass = Fraction(comb(20, 15), 2**20)
    alternative_mass = Fraction(comb(20, 15) * 7**15 * 3**5, 10**20)
    bayes_factor = alternative_mass / null_mass
    close(float(null_mass), stats.binom.pmf(15, 20, .5), 1e-14)
    close(float(alternative_mass), stats.binom.pmf(15, 20, .7), 1e-14)
    close(float(bayes_factor), 12.096975110575478, 1e-12)
    assert bayes_factor == Fraction(7, 5)**15 * Fraction(3, 5)**5
    posterior_equal = null_mass / (null_mass + alternative_mass)
    posterior_skeptical = 9 * null_mass / (9 * null_mass + alternative_mass)
    posterior_tail = tail15 / (tail15 + power)
    close(float(posterior_equal), .07635)
    close(float(posterior_skeptical), .42660)
    close(float(posterior_tail), .04735)
    assert tail15 < posterior_tail < posterior_equal < posterior_skeptical
    prior_null, size, screening_power = Fraction(9, 10), Fraction(1, 20), Fraction(4, 5)
    assert prior_null * size / (prior_null * size + (1-prior_null) * screening_power) == Fraction(9, 25)

    close(stats.norm.sf(1.4), .08076)
    close(2 * stats.norm.sf(1.4), .16151)
    close(2 * stats.norm.sf(2), .04550)
    sample_size = ((stats.norm.ppf(.95) + stats.norm.ppf(.8)) * 10 / 5)**2
    close(sample_size, 24.7302, 1e-4)
    assert ceil(sample_size) == 25
    assert stats.norm.sf(stats.norm.ppf(.95) - 5 * sqrt(24) / 10) < .8
    assert stats.norm.sf(stats.norm.ppf(.95) - 5 * sqrt(25) / 10) >= .8
    close(1-.95**20, .64151)
    assert Fraction(20, 2000) == Fraction(1, 100)

    # Enumerate assignments, independently of any asymptotic reference law.
    values = set(range(1, 9))
    statistics = [abs(Fraction(sum(group), 4)
                      - Fraction(sum(values-set(group)), 4))
                  for group in combinations(values, 4)]
    assert len(statistics) == 70 and sum(x >= 4 for x in statistics) == 2

    close(2 * stats.t.sf(2 / (3/sqrt(10)), 9), .06426)
    interval = stats.t.interval(.95, 9, loc=12, scale=3/sqrt(10))
    close(interval[0], 9.854, .0006)
    close(interval[1], 14.146, .0006)
    raw = [8, 9, 10, 11, 12, 12, 13, 13, 14, 18]
    assert mean(raw) == 12 and variance(raw) == 8
    close(stats.ttest_1samp(raw, 10).statistic, sqrt(5), 1e-12)
    close(stats.ttest_1samp(raw, 10).pvalue, .05218)
    raw_interval = stats.t.interval(.95, 9, loc=12, scale=sqrt(.8))
    close(raw_interval[0], 9.977, .0006)
    close(raw_interval[1], 14.023, .0006)

    differences = [2, 1, 3, 2, 4, 0, 3, 1]
    assert mean(differences) == 2
    assert sum((x-2)**2 for x in differences) == 12
    close(stats.ttest_1samp(differences, 0).statistic, sqrt(56/3), 1e-12)
    close(stats.ttest_1samp(differences, 0).pvalue, .00348)
    paired_interval = stats.t.interval(.95, 7, loc=2, scale=sqrt(3/14))
    close(paired_interval[0], .905, .0006)
    close(paired_interval[1], 3.095, .0006)

    a, b = Fraction(16, 10), Fraction(9, 15)
    dof = float((a+b)**2 / (a*a/9 + b*b/14))
    close(dof, 15.6049)
    close(2*stats.t.sf(3/sqrt(float(a+b)), dof), .06060)
    welch_interval = stats.t.interval(.95, dof, loc=3, scale=sqrt(2.2))
    close(welch_interval[0], -.151, .0006)
    close(welch_interval[1], 6.151, .0006)

    close(stats.chi2.sf(33.75, 15), .00369)
    close(stats.chi2.ppf(.95, 15), 24.996, .0006)
    close(135/stats.chi2.ppf(.975, 15), 4.911, .0006)
    close(135/stats.chi2.ppf(.025, 15), 21.558, .0006)
    die = [18, 22, 16, 24, 20, 20]
    assert sum(Fraction((o-20)**2, 20) for o in die) == 2
    close(stats.chisquare(die).pvalue, .84915)
    table = stats.chi2_contingency([[30, 20, 10], [20, 30, 10]], correction=False)
    assert table.statistic == 4 and table.dof == 2
    close(table.pvalue, .13534)
    table2 = stats.chi2_contingency([[36, 24], [24, 36]], correction=False)
    close(table2.statistic, 4.8, 1e-12)
    close(table2.pvalue, .02846)
    close(sqrt(table2.statistic/120), .2, 1e-12)
    close(2 * stats.binom.cdf(8, 28, .5), .03570)

    root = Path(__file__).resolve().parents[1]
    for filename, expected in [('11_hypothesis_testing.tex', 12),
                               ('12_t_chi_square.tex', 14)]:
        source = (root/'probability-statistics/book/chapters'/filename).read_text()
        exercise_block = source.split(r'\begin{exercisebox}')[1].split(r'\end{exercisebox}')[0]
        assert exercise_block.count(r'\item') == expected
    assert 10 + 15 + 60 + 15 == 100
    assert 20 + 15 + 10 + 10 + 5 == 60
    print('Exact counting, distribution tails, Bayesian updates, intervals, power, and 26-exercise numbering checks passed.')


if __name__ == '__main__':
    main()
