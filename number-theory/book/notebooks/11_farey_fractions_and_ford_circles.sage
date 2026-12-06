# %% [markdown]
# # Lab 11 · Draw the cover with Ford circles
#
# Put a circle of radius $1/(2b^2)$ above the reduced fraction $a/b$, tangent
# to the number line. Start with $1/3$ and $1/2$. Which fraction between them
# has the smallest denominator? Where would its circle touch its neighbors?
# This is Project N in Chapter 14. Change the denominator limit to make
# your own cover.

# %%
from itertools import combinations
import matplotlib.pyplot as plt
from matplotlib.patches import Circle

def farey(order):
    if order < 1:
        raise ValueError("The denominator limit must be positive.")
    return sorted(QQ(a)/b for b in range(1, order+1) for a in range(b+1) if gcd(a,b) == 1)

def radius(x):
    return 1/(2*x.denominator()**2)

def determinant(x, y):
    return x.denominator()*y.numerator() - x.numerator()*y.denominator()

def mediant(x, y):
    return QQ(x.numerator()+y.numerator())/(x.denominator()+y.denominator())

left, right = QQ(1)/3, QQ(1)/2
middle = mediant(left, right)
print("Between them at orders 4 and 5:",
      [[x for x in farey(n) if left < x < right] for n in (4, 5)])
assert middle == QQ(2)/5

# %% [markdown]
# ## A gallery by denominator
#
# The first panel uses the cover's window. In the second, the larger circles
# become arches over a new family at $4/11$, $3/8$, and $5/13$. The axes use
# the same scale in each direction, even in the enlargement. Raise the
# denominator limit from 24 to 40. Which circles appear in the gaps?

# %%
# Website preview
def draw_fords(ax, order, lo, hi, height, labels):
    palette = ("#bed5c8", "#98c5bb", "#d3bc8d", "#9eb8cb", "#a9c9bd")
    highlights = {left: "#287d79", middle: "#e4b557", right: "#c9674e"}
    for x in farey(order):
        r, center = float(radius(x)), float(x)
        if center+r < lo or center-r > hi:
            continue
        fill = highlights.get(x, palette[int(x.denominator()) % len(palette)])
        ax.add_patch(Circle((center, r), r, facecolor=fill, edgecolor="#324e4b",
                            linewidth=0.75 if x.denominator() <= 8 else 0.4))
    for x in labels:
        r = float(radius(x))
        if x.denominator() <= order and lo < x < hi and r < height:
            color = "white" if x in (left, right) else "#253d3b"
            label = rf"$\frac{{{x.numerator()}}}{{{x.denominator()}}}$"
            ax.text(float(x), r, label, ha="center", va="center", color=color,
                    fontsize=14 if x.denominator() <= 8 else 10)
    ax.set(aspect="equal", xlim=(float(lo), float(hi)), ylim=(0, float(height)),
           facecolor="#faf6ec", yticks=[], xticks=[float(lo), float(hi)],
           xticklabels=[str(lo), str(hi)])
    ax.tick_params(length=3, colors="#435850")
    ax.spines[["top", "left", "right"]].set_visible(False)
    ax.spines["bottom"].set_color("#435850")

order = 24
fig, (overview, detail) = plt.subplots(1, 2, figsize=(10.2, 3.85),
                                       gridspec_kw={"width_ratios": [1.55, 1]},
                                       layout="constrained")
draw_fords(overview, order, QQ(1)/4, QQ(2)/3, QQ(13)/50, (left, middle, right))
overview.set_title("The cover window", loc="left")
draw_fords(detail, order, left, middle, QQ(1)/26, (QQ(4)/11, QQ(3)/8, QQ(5)/13))
detail.set_title("Between 1/3 and 2/5", loc="left")
plt.show()

# %% [markdown]
# ## Which circles can touch?
#
# For $x=a/b$ and $y=c/d$ compare the squared distance between centers with
# $(r_x+r_y)^2$. The difference simplifies to
# $$ (x-y)^2-4r_xr_y=\frac{(bc-ad)^2-1}{b^2d^2}. $$
# Explain why distinct reduced fractions give disjoint interiors, and identify
# the exact condition for tangency. Floating-point coordinates enter only
# when we draw.

# %%
for x, y in combinations(farey(12), 2):
    gap = (x-y)**2 - 4*radius(x)*radius(y)
    assert gap >= 0
    assert (gap == 0) == (abs(determinant(x, y)) == 1)

def contact(x, y):
    if abs(determinant(x, y)) != 1:
        raise ValueError("The two circles do not touch.")
    r, s = radius(x), radius(y)
    return ((s*x+r*y)/(r+s), 2*r*s/(r+s))

fig, ax = plt.subplots(figsize=(7.4, 3.9), layout="constrained")
for x, color in zip((left,middle,right), ("#177b7c", "#d9a33b", "#d95839")):
    r = float(radius(x))
    ax.add_patch(Circle((float(x),r), r, facecolor=color, alpha=0.22, edgecolor="none"))
    ax.add_patch(Circle((float(x),r), r, fill=False, edgecolor=color, linewidth=2))
for x, y in combinations((left,middle,right), 2):
    xy = contact(x, y)
    print(f"{x} and {y} touch at {xy}")
    ax.plot([float(x),float(y)], [float(radius(x)),float(radius(y))], ":", color="#354854")
    ax.plot(float(xy[0]),float(xy[1]), "o", color="#192c39", ms=5)
assert contact(left, right) == (QQ(5)/13, QQ(1)/13)
ax.axhline(0, color="#233c47", lw=1)
ax.set(aspect="equal", xlim=(0.27,0.64), ylim=(-0.004,0.26), title="Three circles, three points of tangency")
ax.set_xticks([float(x) for x in (left,middle,right)], [str(x) for x in (left,middle,right)])
ax.set_yticks([])
ax.spines[:].set_visible(False)
plt.show()

# %% [markdown]
# ## When does a fraction enter the gap?
#
# Suppose $bc-ad=1$ and $a/b<u/v<c/d$. The integers $bu-av$ and $cv-du$
# are positive. Expand $d(bu-av)+b(cv-du)$ to show $v\ge b+d$.
# When does equality hold? Check that the mediant is reduced and attains
# equality. This explains why the little circle appears at order 5.

# %%
for order in range(1, 30):
    seq = farey(order)
    inserted = []
    for x, y in zip(seq, seq[1:]):
        assert determinant(x, y) == 1
        if x.denominator() + y.denominator() == order+1:
            inserted.append(mediant(x, y))
    assert sorted(seq + inserted) == farey(order+1)

# %% [markdown]
# ## An arithmetic shadow of the picture
#
# For the Farey average in Chapter 7, include $1/1$ and omit $0/1$.
# Sum $\cos(2\pi a/b)$ over the fractions with denominator exactly $b$.
# Predict the answers for $b=4,5,6$. The primitive $b$th roots of unity
# let us do the sum exactly. Opposite imaginary parts cancel in pairs.

# %%
def primitive_root_sum(b):
    z = CyclotomicField(b).gen()
    return ZZ(sum(z**a for a in range(1,b+1) if gcd(a,b) == 1))

limit = 48
levels = [primitive_root_sum(b) for b in range(1,limit+1)]
assert levels == [moebius(b) for b in range(1,limit+1)]
from itertools import accumulate
fig, ax = plt.subplots(figsize=(8, 3.1), layout="constrained")
ax.step(range(1,limit+1), list(accumulate(levels)), where="post", color="#126e70", lw=2)
ax.axhline(0, color="#687980", lw=0.8)
ax.set(xlabel="Maximum denominator N", ylabel="Sum of cosines", title="The Mertens function from the same fractions")
plt.show()

# %% [markdown]
# **Explain the cancellation.** The full grid of $m$th roots sums to zero
# when $m>1$ and to one when $m=1$. Group those roots by their exact orders
# and apply Möbius inversion. Why would including $0/1$ shift the graph?
#
# **Design a crop.** Choose two touching circles with denominators at least
# five. Give their mediant and the three contact points in exact arithmetic.
# Draw the result and explain which denominator limit reveals all three.
# Notebook 12 uses the same neighbor relation to assemble digital lines.
#
# L. R. Ford introduced the construction in [“Fractions” (1938)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/ford.pdf).
