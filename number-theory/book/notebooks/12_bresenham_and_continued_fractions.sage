# %% [markdown]
# # Lab 12 · How does a straight line choose its pixels?
#
# Draw the segment from $(0,0)$ to $(13,5)$ on squared paper. Choose one
# pixel center in each column. Write **0** for a horizontal step and **1**
# for a diagonal step. How much of that word can you predict from the
# continued fraction $5/13=[0;2,1,1,2]$?
#
# ## One integer decides each step
#
# Begin in the first octant, with width $q>0$ and rise $0\le p\le q$.
# At $(x,y)$, the next pixel is either $(x+1,y)$ or $(x+1,y+1)$.
# Compare the true height at $x+1$ with the midpoint $y+1/2$.
# Multiplication by $2q$ gives the decision integer
# $$D=2p(x+1)-q(2y+1).$$
# Choose the higher pixel on a tie. After a horizontal step add $2p$ to
# $D$; after a diagonal step add $2p-2q$. Trace the first four decisions by hand.

# %%
def first_octant(q, p):
    if not (0 <= p <= q):
        raise ValueError("Use integer width and rise with 0 <= rise <= width.")
    y = 0
    decision = 2*p - q
    points = [(0, 0)]
    for x in range(1, q+1):
        if decision >= 0:
            y += 1
            decision -= 2*q
        decision += 2*p
        points.append((x, y))
    return points

def step_word(points):
    return "".join(str(b[1]-a[1]) for a, b in zip(points, points[1:]))

q, p = 13, 5
print("Centers:", first_octant(q, p))
print("Horizontal (0) or diagonal (1):", step_word(first_octant(q, p)))
assert first_octant(4, 2) == [(0,0),(1,1),(2,1),(3,2),(4,2)]

# %% [markdown]
# ## The segment and the error at its pixel centers
#
# The squares are the chosen pixels, and the dots mark their centers. In
# the lower panel a positive error means that the center lies above the line.
# Try $p/q=2/4$ to put the line on two halfway boundaries. Which sign of
# a half-pixel error does our tie rule permit?

# %%
# Website preview
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle

def draw_pixels(q, p):
    if q < 1:
        raise ValueError("Choose a positive width for the drawing.")
    points = first_octant(q, p)
    fig, (grid, err) = plt.subplots(2, 1, figsize=(9, 5.1), layout="constrained",
                                    gridspec_kw={"height_ratios": [3, 1]})
    for x, y in points:
        grid.add_patch(Rectangle((float(x)-0.5,float(y)-0.5), 1, 1, fc="#97c9c1", ec="#276966"))
    for x in range(q+2):
        grid.axvline(float(x)-0.5, lw=0.45, color="#bec8c3", zorder=0)
    for y in range(p+2):
        grid.axhline(float(y)-0.5, lw=0.45, color="#bec8c3", zorder=0)
    xs, ys = zip(*points)
    grid.plot(xs, ys, "o", color="#153e4c", ms=3)
    grid.plot([0,q], [0,p], color="#c34d32", lw=2)
    grid.set(aspect="equal", xlim=(-0.55,float(q)+0.55), ylim=(-0.55,float(p)+0.55),
             title=f"Nearest pixels for rise {p}, run {q}", ylabel="Row")
    errors = [float(y-QQ(x*p)/q) for x, y in points]
    err.axhspan(-0.5, 0.5, color="#eef3ef")
    err.axhline(0, color="#748582", lw=0.8)
    err.vlines(xs, 0, errors, color="#177b7c")
    err.plot(xs, errors, "o", color="#177b7c", ms=4)
    err.set(xlim=(-0.55,float(q)+0.55), ylim=(-0.57,0.57), yticks=[-0.5,0,0.5],
            xlabel="Column", ylabel="Error\n(pixels)")
    plt.show()

draw_pixels(q, p)

# %% [markdown]
# ## A second way to write the word
#
# First round every height *down*. Then the step in column $k$ to $k+1$
# is the difference of two consecutive floors:
# $$w_k=\lfloor(k+1)p/q\rfloor-\lfloor kp/q\rfloor.$$
# Write this word for $1/3$ and $1/2$. Join the two words and compare the
# result with the one for their mediant $2/5$, the small circle on the cover.

# %%
def lower_word(p, q):
    return "".join(str((k+1)*p//q - k*p//q) for k in range(q))

for a, b in [(1,3),(1,2),(2,5)]:
    print(f"{a}/{b}: {lower_word(a,b)}")
assert lower_word(2,5) == lower_word(1,3) + lower_word(1,2)

# %% [markdown]
# **Why the splice works.** Suppose $a/b<c/d$ and $bc-ad=1$. Set
# $m=(a+c)/(b+d)$. For $0\le k\le b$, the difference $km-ka/b$ is
# $k/[b(b+d)]<1/b$. The fractional parts of $ka/b$ are spaced on a
# $1/b$ grid, so adding this difference cannot cross the next integer.
# In the remaining columns put $k=b+j$, with $0\le j\le d$. Now
# $(b+j)m-(a+jc/d)=(d-j)/[d(b+d)]<1/d$. The floors again agree.
# Taking successive differences proves that the lower slope's block comes first.
#
# ## Let the partial quotients do the assembling
#
# Consecutive convergents are determinant-one neighbors. A partial
# quotient $a_i$ means taking the mediant with the preceding convergent
# $a_i$ times, starting from the one before it. The order of the two slopes
# alternates. For $5/13$, start with the blocks for $0/1$ and $1/2$ and watch
# how $1/3$, $2/5$, and $5/13$ grow. Decide which block must be repeated twice
# in the last row.

# %%
def convergent_words(p, q):
    slope = QQ(p)/q
    if not 0 <= slope <= 1:
        raise ValueError("Use a slope between zero and one.")
    if slope in (0, 1):
        return [(slope, str(slope))]
    cf = continued_fraction(slope)
    digits = list(cf)
    rows = [(QQ(0), "0"), (cf.convergent(1), "0"*(digits[1]-1) + "1")]
    for i in range(2, len(digits)):
        older, a = rows[-2]
        previous, b = rows[-1]
        repeated = b * digits[i]
        word = a + repeated if older < previous else repeated + a
        rows.append((cf.convergent(i), word))
    return rows

rows = convergent_words(p, q)
for fraction, word in rows:
    print(str(fraction).rjust(5), " ", word)
    assert word == lower_word(fraction.numerator(), fraction.denominator())

# %%
fig, ax = plt.subplots(figsize=(8.6, 3.1), layout="constrained")
for i, (fraction, word) in enumerate(rows):
    for x, digit in enumerate(word):
        ax.add_patch(Rectangle((x,i-0.38), 1, 0.76, ec="white",
                               fc=("#dce9e3" if digit == "0" else "#216b70")))
        ax.text(x+0.5, i, digit, ha="center", va="center",
                color=("#233c47" if digit == "0" else "white"))
ax.set(xlim=(0,len(rows[-1][1])), ylim=(len(rows)-0.4,-0.6),
       yticks=range(len(rows)), yticklabels=[str(f) for f,w in rows],
       xticks=[], title="Step blocks of the lower digital line")
ax.spines[:].set_visible(False)
plt.show()

# %% [markdown]
# ## Shift the starting column to recover Bresenham's pixels
#
# Bresenham chooses the nearest height, $\lfloor kp/q+1/2\rfloor$.
# For coprime $p,q$ and $q>1$, choose $t$ with
# $tp\equiv\lfloor q/2\rfloor\pmod q$. Dividing $tp$ by $q$ shows that
# shifting the lower word left by $t$ columns adds exactly this rounding
# offset before taking successive differences. For odd $q$, replacing
# $1/2$ by $\lfloor q/2\rfloor/q$ gives the same floors on the grid.
# For $5/13$ the shift is nine columns. Multiplying both $p$ and $q$ by
# $g$ repeats the primitive block $g$ times.

# %%
def centered_word(p, q):
    g = gcd(p, q)
    a, b = p//g, q//g
    word = convergent_words(a, b)[-1][1]
    shift = (b//2 * inverse_mod(a, b)) % b if b > 1 else 0
    return (word[shift:] + word[:shift]) * g

for width in range(1, 45):
    for rise in range(width+1):
        points = first_octant(width, rise)
        expected = [(x, (2*x*rise+width)//(2*width)) for x in range(width+1)]
        assert points == expected
        assert step_word(points) == centered_word(rise, width)
print("Centered word for 5/13:", centered_word(5,13))

# %% [markdown]
# **Put the two rules on the same grid.** An open square marks the floor of
# the line's height. A filled dot marks the nearest pixel. Where both rules
# agree, the dot lies inside the square. For rise two and run four, identify
# the two columns where the real line passes exactly halfway between rows.

# %%
fig, axes = plt.subplots(1, 2, figsize=(10, 3.9), layout="constrained",
                         gridspec_kw={"width_ratios": [2, 1]})
for ax, (width, rise) in zip(axes, [(13, 5), (4, 2)]):
    columns = list(range(width+1))
    lower = [x*rise//width for x in columns]
    nearest = [y for x,y in first_octant(width, rise)]
    ax.plot([0,width], [0,rise], color="#bd543b", label="Exact line")
    ax.plot(columns, lower, "s", ms=9, mfc="none", mec="#1b5758", label="Lower")
    ax.plot(columns, nearest, "o", ms=4, color="#223f61", label="Nearest")
    ax.set(aspect="equal", xticks=columns, yticks=range(rise+1),
           xlabel="Column", title=f"Rise {rise}, run {width}")
    ax.set_axisbelow(True)
    ax.grid(color="#d8e2df", lw=0.7)
axes[0].set_ylabel("Row")
axes[0].legend(loc="upper left", fontsize=8, frameon=False)
plt.show()

# %% [markdown]
# ## Draw in any direction
#
# Interchange the axes for a steep slope. Orient the major axis forward,
# reflect the minor coordinate if needed, then undo those changes. Choosing
# the canonical direction before rounding makes reversed endpoints retrace
# the same pixels, including ties.

# %%
def pixel_segment(start, end):
    x0, y0 = start
    x1, y1 = end
    steep = abs(y1-y0) > abs(x1-x0)
    if steep:
        x0, y0, x1, y1 = y0, x0, y1, x1
    backwards = x0 > x1
    if backwards:
        x0, y0, x1, y1 = x1, y1, x0, y0
    sign = 1 if y1 >= y0 else -1
    points = [(x0+x,y0+sign*y) for x,y in first_octant(x1-x0,abs(y1-y0))]
    if steep:
        points = [(y,x) for x,y in points]
    return points[::-1] if backwards else points

start = (2, -3)
for dx in range(-8,9):
    for dy in range(-8,9):
        end = (start[0]+dx, start[1]+dy)
        pts = pixel_segment(start, end)
        assert (pts[0], pts[-1]) == (start,end)
        assert pts == pixel_segment(end,start)[::-1]
        assert len(pts) == max(abs(dx),abs(dy))+1
        assert all(max(abs(x-u),abs(y-v)) == 1 for (x,y),(u,v) in zip(pts,pts[1:]))

# %% [markdown]
# **Investigate.** Pick a slope with a large partial quotient and predict
# which short block dominates its word. Prove that any two windows of the
# same length in the periodic lower word contain numbers of diagonal steps
# differing by at most one. What happens when you change the rounding phase?
#
# The original plotter algorithm is described by [Jack Bresenham (1965)](https://doi.org/10.1147/sj.41.0025).
# The [DGtal account of digital straight lines](https://www.dgtal.org/doc/2.2/moduleDigitalStraightness.html)
# gives the related continued-fraction recursion for horizontal/vertical steps.
# Our 0 and 1 encode horizontal/diagonal steps, with one letter per column.
