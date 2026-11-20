# Editable LaTeX lecture sources

Run `python3 build.py` from this directory. A TeX distribution with Beamer,
Latin Modern, and the standard math packages is required. The script invokes
`pdflatex` twice per target and writes the two lecture PDFs, presenter notes,
and `latex-source.zip` to the parent directory. Pass `--build-dir /some/path`
to retain logs and intermediate files for inspection.

The same content files drive slides and notes:

```tex
\teachslide{Title}{Minutes}{Visible slide content}{Presenter explanation}
\teachcover{Title}{Minutes}{Visible cover content}{Presenter explanation}
\backups
\backupslide{Title}{Visible content}{Presenter explanation}
```

- `lecture-1-content.tex`: 42 main slides totaling 100 minutes, then 3 optional slides.
- `lecture-2-content.tex`: 44 main slides totaling 100 minutes, then 3 optional slides.
- `lecture-1-slides.tex`, `lecture-2-slides.tex`: wrappers and PDF metadata.
- `slide-style.tex`: the existing course's 16:9 dimensions, typography,
  colors, and footer conventions, with the extra symbol macros needed here.
- `presenter-notes.tex`: timing counters, route tables, teaching guidance,
  shared content inclusion, and references.

Edit each slide's explanation once, in the fourth argument. Notes suppress
the visible slide body and print the explanation with its time window.
Slide decks suppress the notes. The notes compiler checks each core duration
and core slide count, and the Python builder verifies them before compilation.

When changing a route, update the time allocations, route tables, wrapper
`coreSlides` and `lectureMinutes` values, and expected counts/durations in
the notes. The `SHORT_ROUTE_1` and `SHORT_ROUTE_2` comments in the notes list
the 21-slide, 50-minute selections; the builder checks their order, uniqueness,
range, and duration. Keep those comments synchronized with the printed tables.
The expanded sequences end at the exit questions after a suggested 100 minutes.
Questions and answers occupy different pages; optional pages do not advance
the main frame counter.

All equations and tables remain editable in LaTeX. There are no external
assets or online dependencies. Source links in the notes document the
mathematics and protocol details; they are not needed to run the slides.
