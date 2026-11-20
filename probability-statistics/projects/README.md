# Individual probability projects

The student guide offers nine scoped projects, including ML classification,
calibration, regression, forecasting, comparison of means, contingency
tables, test calibration by simulation, and physical randomizers.

- `probability_project_guide.pdf`: student questions, mathematical requirements,
  deliverables, proposed milestones, and links to specific datasets.
- `probability_project_rubrics.pdf`: analytic marking rubrics and a score sheet.
- `project_guide.tex`, `project_rubrics.tex`, `preamble.tex`: editable sources.
- `dataset-manifest.json`: access/schema checks and SHA-256 hashes for six
  pinned OpenML files and three original-source downloads, verified 2026-11-17.

Projects are **individual**, as requested. The proposed per-project marks are
proposal 10, checkpoint 15, final report 60, and oral explanation 15. Dates,
number of projects, page limits, and conversion into the course grade remain
instructor choices. Suggested defaults are labeled in the documents.

The rubrics reward statistical reasoning, defensible validation, uncertainty,
reproducibility, and explanation. High accuracy, significant results, expensive
models, and advanced software are not requirements for full credit.

## Dataset choices

| OpenML ID | Version | File | Rows | Target |
| --- | --- | --- | ---: | --- |
| 42585 | 1 | penguins | 344 | species |
| 44 | 1 | spambase | 4,601 | class |
| 40691 | 1 | wine-quality-red | 1,599 | class (quality score) |
| 196 | 1 | autoMpg | 398 | class (mpg) |
| 183 | 1 | abalone | 4,177 | Class_number_of_rings |
| 42712 | 2 | Bike_Sharing_Demand | 17,379 | count |

All six actual ARFF files were downloaded and parsed, rather than relying
only on catalog descriptions. The guide records important schema differences:
the penguin sex coding, Auto MPG's renamed target and model-year field,
ordinal targets, and bike-demand components that leak the total. UCI's dated
`day.csv` (731 rows) is recommended for the daily forecasting project.
The authors' eight-column penguin CSV is preferred for the comparison-of-means
project because it retains year.

Raw datasets are not redistributed here. Links, hashes, and retrieval details
identify the checked files; students still need to audit their own downloaded
copy and respect the original source's citation and license terms. Verification
of a file's schema does not establish independent sampling or representativeness.

## Build

Run `make` with a standard TeX Live/MacTeX installation. `make clean` removes
LaTeX intermediates and retains the named teaching PDFs.

Both PDFs were built and visually reviewed on 2026-11-17: the guide has eight
pages and the rubrics have three. Their final LaTeX logs contain no warnings
or overfull/underfull boxes.

The hypothesis-testing sequence is in the course book's Chapters 11--12,
with solutions to all 26 new exercises in the existing solutions appendix.
The student page is published at
[introproba.dimensionreducers.ai/projects](https://introproba.dimensionreducers.ai/projects).
It includes all nine choices, the guide and rubric PDFs, the dataset manifest,
and links to the new book chapters. Site version 10 was published on
2026-11-17; the live downloads were checked against these canonical files.
Publication does not create a Canvas assignment or set a course deadline.
