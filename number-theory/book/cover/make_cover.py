"""Typeset the front cover and a paperback wrap using the manuscript's trim and extent."""

import argparse
import math
import subprocess
from fractions import Fraction
from pathlib import Path
from tempfile import TemporaryDirectory

from pypdf import PdfReader
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfgen.canvas import Canvas


HERE = Path(__file__).resolve().parent
TITLE = "Patterns, Proofs, and Primes"
AUTHOR = "Igor Rivin"
POINTS = 72
PANEL_W, PANEL_H = 612, 792
BLEED = POINTS / 8
PAPER_CALIPER = {  # KDP paperback inches per interior page
    "standard-color": .002252, "premium-color": .002347,
    "white-bw": .002252, "cream-bw": .0025,
}

# Process inks, in CMYK order.
PAPER = (.018, .030, .090, .0)
INK = (.74, .57, .43, .68)
TEAL = (.88, .42, .46, .32)
SEA = (.52, .18, .28, .04)
RED = (.025, .81, .92, .015)
RED_DARK = (.06, .95, .96, .28)
BLACK = (0, 0, 0, .88)
WHITE = (0, 0, 0, 0)
SERIF, BOLD, ITALIC, SANS = "Cochineal-Roman", "Cochineal-Bold", "Cochineal-Italic", "TeXGyreHeros"


def register_fonts():
    """Use the same redistributable Type 1 fonts wherever TeX Live is installed."""
    for family, stem in [(SERIF, SERIF), (BOLD, BOLD), (ITALIC, ITALIC), (SANS, "qhvr")]:
        afm, pfb = [
            subprocess.check_output(["kpsewhich", f"{stem}.{ext}"], text=True).strip()
            for ext in ("afm", "pfb")
        ]
        face = pdfmetrics.EmbeddedType1Face(afm, pfb)
        pdfmetrics.registerTypeFace(face)
        pdfmetrics.registerFont(pdfmetrics.Font(family, face.name, "WinAnsiEncoding"))


def lettering(c, x, y, words, font, size, color=INK, tracking=0):
    text = c.beginText(x, y)
    text.setFont(font, size)
    text.setFillColorCMYK(*color)
    text.setCharSpace(tracking)
    text.textOut(words)
    c.drawText(text)


def centered(c, x, y, words, font, size, color=BLACK):
    width = pdfmetrics.stringWidth(words, font, size)
    lettering(c, x - width / 2, y, words, font, size, color)


def rule(c, x0, y0, x1, y1, color=BLACK, weight=.75):
    c.setStrokeColorCMYK(*color)
    c.setLineWidth(weight)
    c.line(x0, y0, x1, y1)


def window(c, left, bottom, width, height):
    path = c.beginPath()
    path.rect(left, bottom, width, height)
    c.clipPath(path, stroke=0)


def disk(c, x, baseline, scale, fraction):
    """The Ford circle for a/b has radius 1/(2b²) in number-line units."""
    radius = scale / (2 * fraction.denominator ** 2)
    y = baseline + radius
    den = fraction.denominator
    fill = {2: RED, 3: TEAL, 4: SEA, 5: INK}.get(den, TEAL if den % 2 else SEA)
    c.setFillColorCMYK(*fill)
    c.circle(x, y, radius, fill=1, stroke=0)
    if den > 4:
        return

    # Curved engraved lines are clipped to the disk. Its mathematical boundary stays exact.
    c.saveState()
    outline = c.beginPath()
    outline.circle(x, y, radius)
    c.clipPath(outline, stroke=0)
    line_color = {2: RED_DARK, 3: SEA, 4: PAPER}[den]
    c.setStrokeColorCMYK(*line_color)
    pitch = max(2.6, radius / 36)
    c.setLineWidth(.85 if den == 2 else .75)
    focus_x, focus_y = x - .80 * radius, y + .95 * radius
    for i in range(math.ceil(2.8 * radius / pitch)):
        c.circle(focus_x, focus_y, (.48 * radius) + i * pitch, stroke=1, fill=0)
    c.restoreState()


def number_line(c, origin, baseline, scale, fractions, left, right, top, labels):
    c.saveState()
    window(c, left, baseline - .4, right - left, top - baseline + .4)
    for f in fractions:
        x = origin + float(f) * scale
        r = scale / (2 * f.denominator ** 2)
        if x + r > left and x - r < right:
            disk(c, x, baseline, scale, f)
    rule(c, left, baseline, right, baseline, INK, .85)
    c.restoreState()
    for f in labels:
        x = origin + scale * float(f)
        rule(c, x, baseline - 1.4, x, baseline - 5.8)
        centered(c, x, baseline - 20, str(f), SERIF, 13)


def front(c):
    lettering(c, 48, 737, "AN INTRODUCTION TO NUMBER THEORY", SANS, 12.5, BLACK, 1.7)
    lettering(c, 42, 632, "Patterns,", BOLD, 101)
    lettering(c, 42, 552, "Proofs,", BOLD, 101)
    lettering(c, 46, 472, "and", ITALIC, 69)
    lettering(c, 171, 472, "Primes", BOLD, 101)

    order = 20
    fractions = [Fraction(a, b) for b in range(2, order + 1)
                 for a in range(1, b) if math.gcd(a, b) == 1]
    labels = [Fraction(1, 4), Fraction(1, 3), Fraction(2, 5), Fraction(1, 2),
              Fraction(3, 5), Fraction(2, 3)]
    # The two vertical cuts pass exactly through the contact points of 1/4 and 2/3.
    left, right = 48, 564
    scale = (right - left) / float(labels[-1] - labels[0])
    number_line(c, left - scale * float(labels[0]), 125, scale,
                fractions, left, right, 447, labels)

    lettering(c, 47, 45, AUTHOR, SERIF, 32)
    credit = "With acknowledgements to Codex"
    lettering(c, 564 - pdfmetrics.stringWidth(credit, ITALIC, 12), 47, credit, ITALIC, 12, BLACK)


def paragraph(c, y, copy):
    for line in simpleSplit(copy, SERIF, 18.25, 482):
        lettering(c, 50, y, line, SERIF, 18.25, BLACK)
        y -= 24
    return y - 16


def back(c):
    lettering(c, 47, 685, "What lies between", BOLD, 48)
    lettering(c, 47, 635, "a third and a half?", ITALIC, 49)
    y = paragraph(c, 562,
                  "Draw a circle tangent to the number line at each reduced fraction. Give it "
                  "a diameter equal to one over the square of its denominator. The circles at "
                  "1/3 and 1/2 touch. The little one tucked between them sits at 2/5. Why does "
                  "adding the two numerators and the two denominators tell us where to draw it?")
    y = paragraph(c, y,
                  "Igor Rivin builds number theory out of questions like this. Rotating a "
                  "necklace gives a proof of Fermat’s little theorem. Multiplying geometric "
                  "series reveals why there are infinitely many primes. A question about squares "
                  "leads to quadratic reciprocity and a probabilistic test for primality.")
    paragraph(c, y, "For readers comfortable with algebra and induction, the book pairs its "
                    "proofs with worked examples, exercises with hints and solutions, and nine "
                    "SageMath notebooks.")

    trio = [Fraction(1, 3), Fraction(2, 5), Fraction(1, 2)]
    number_line(c, -81, 62, 480, trio, 49, 246, 189, trio)


def spine(c, x, width, trim_h, print_pages):
    if print_pages < 80 or width < 18:
        return
    c.saveState()
    c.translate(x + width / 2, BLEED)
    c.rotate(-90)
    size = min(15, width - 2 * 4.5)
    # Center the full font box, including descenders, between the two folds.
    for copy, font, from_top in [(TITLE, BOLD, True), (AUTHOR, SERIF, False)]:
        asc, desc = pdfmetrics.getAscentDescent(font, size)
        start = -trim_h + 44 if from_top else -44 - pdfmetrics.stringWidth(copy, font, size)
        lettering(c, start, -(asc + desc) / 2, copy, font, size, BLACK)
    c.restoreState()


def draw_panel(c, painter, left, bottom, width, height):
    # Keep circles round when a different publisher requests a different aspect ratio.
    factor = min(width / PANEL_W, height / PANEL_H)
    c.saveState()
    c.translate(left + (width - PANEL_W * factor) / 2, bottom + (height - PANEL_H * factor) / 2)
    c.scale(factor, factor)
    painter(c)
    c.restoreState()


def sheet(path, width, height):
    c = Canvas(str(path), pagesize=(width, height), invariant=1, pageCompression=1,
               pdfVersion=(1, 3), initialFontName=SERIF, enforceColorSpace="CMYK")
    c.setTitle(TITLE)
    c.setAuthor(AUTHOR)
    c.setFillColorCMYK(*PAPER)
    c.rect(0, 0, width, height, stroke=0, fill=1)
    return c


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--interior", type=Path, default=HERE.parent / "patterns_proofs_primes.pdf")
    parser.add_argument("--output", type=Path, default=HERE)
    parser.add_argument("--stock", choices=PAPER_CALIPER, default="standard-color")
    parser.add_argument("--spine-inches", type=float, help="use a printer's supplied spine width")
    parser.add_argument("--trim", type=float, nargs=2, metavar=("WIDTH_IN", "HEIGHT_IN"),
                        help="finished trim when the interior PDF includes unmarked bleed")
    args = parser.parse_args()
    interior = PdfReader(args.interior)
    dimensions = {(round(float(p.trimbox.width), 3), round(float(p.trimbox.height), 3))
                  for p in interior.pages}
    if args.trim:
        w, h = (v * POINTS for v in args.trim)
    elif len(dimensions) == 1:
        w, h = dimensions.pop()
    else:
        parser.error("supply --trim for an interior with mixed trim boxes")
    print_pages = 2 * ((len(interior.pages) + 1) // 2)
    spine_in = args.spine_inches if args.spine_inches is not None else print_pages * PAPER_CALIPER[args.stock]
    if not all(math.isfinite(n) and n > 0 for n in [w, h, spine_in]):
        parser.error("trim and spine dimensions must be positive and finite")
    sw = spine_in * POINTS
    register_fonts()
    args.output.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=args.output) as tmp:
        tmp = Path(tmp)
        c = sheet(tmp / "front-cover.pdf", w, h)
        draw_panel(c, front, 0, 0, w, h)
        c.showPage()
        c.save()

        c = sheet(tmp / "paperback-wrap.pdf", 2 * w + sw + 2 * BLEED, h + 2 * BLEED)
        draw_panel(c, back, BLEED, BLEED, w, h)
        spine(c, BLEED + w, sw, h, print_pages)
        draw_panel(c, front, BLEED + w + sw, BLEED, w, h)
        # The barcode is assigned later. Reserve the standard lower-right back-cover area.
        c.setFillColorCMYK(*WHITE)
        c.rect(BLEED + w - 2.25 * POINTS, BLEED + .25 * POINTS,
               2 * POINTS, 1.2 * POINTS, stroke=0, fill=1)
        c.showPage()
        c.save()
        for name in ("front-cover.pdf", "paperback-wrap.pdf"):
            (tmp / name).replace(args.output / name)
    print(f"{len(interior.pages)} manuscript pages; {print_pages} bound pages. "
          f"Trim {w / POINTS:g} × {h / POINTS:g} in; spine {spine_in:.6f} in; "
          f"wrap {(2 * w + sw + 2 * BLEED) / POINTS:.6f} × {(h + 2 * BLEED) / POINTS:g} in.")


if __name__ == "__main__":
    main()
