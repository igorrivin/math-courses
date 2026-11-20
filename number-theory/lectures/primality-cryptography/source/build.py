#!/usr/bin/env python3
"""Build the expanded LaTeX decks, presenter notes, and source archive."""
import argparse
from contextlib import nullcontext
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import zipfile

SOURCE = Path(__file__).resolve().parent
DESTINATION = SOURCE.parent
DECKS = {
    1: "lecture-1-primality-factoring.pdf",
    2: "lecture-2-rsa-bitcoin.pdf",
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build-dir", type=Path,
                        help="Optional directory retaining TeX logs and intermediate PDFs")
    args = parser.parse_args()
    for number in DECKS:
        content = (SOURCE / f"lecture-{number}-content.tex").read_text()
        minutes = re.findall(r"\\teach(?:slide|cover)\{.*?\}\{(\d+)\}", content, re.S)
        wrapper = (SOURCE / f"lecture-{number}-slides.tex").read_text()
        declared = int(re.search(r"\\newcommand\{\\coreSlides\}\{(\d+)\}", wrapper)[1])
        duration = int(re.search(r"\\newcommand\{\\lectureMinutes\}\{(\d+)\}", wrapper)[1])
        backups = len(re.findall(r"\\backupslide\{", content))
        if sum(map(int, minutes)) != duration or len(minutes) != declared:
            raise RuntimeError(f"Lecture {number}: check timing and declared slide count")
        notes = (SOURCE / "presenter-notes.tex").read_text()
        route = re.search(rf"^% SHORT_ROUTE_{number}: ([0-9,]+)$", notes, re.M)
        selected = [int(value) for value in route[1].split(",")]
        if selected != sorted(set(selected)) or not all(1 <= value <= declared for value in selected):
            raise RuntimeError(f"Lecture {number}: invalid short-route slide selection")
        if sum(int(minutes[value - 1]) for value in selected) != 50:
            raise RuntimeError(f"Lecture {number}: short route is not 50 minutes")
        print(f"Lecture {number}: {declared} main slides, {backups} optional; {duration} minutes",
              flush=True)
        print(f"  Short route: {len(selected)} slides, 50 minutes", flush=True)

    context = (nullcontext(str(args.build_dir.resolve())) if args.build_dir
               else tempfile.TemporaryDirectory(prefix="primality-lectures-tex-"))
    targets = [(f"lecture-{number}-slides", filename) for number, filename in DECKS.items()]
    targets.append(("presenter-notes", "presenter-notes.pdf"))
    with context as directory:
        build = Path(directory)
        build.mkdir(parents=True, exist_ok=True)
        for stem, filename in targets:
            for _ in range(2):
                result = subprocess.run(
                    ["pdflatex", "-interaction=nonstopmode", "-halt-on-error",
                     f"-output-directory={build}", f"{stem}.tex"],
                    cwd=SOURCE, text=True, capture_output=True)
                if result.returncode:
                    raise RuntimeError(result.stdout[-10000:] + result.stderr)
            log = (build / f"{stem}.log").read_text()
            warnings = re.findall(
                r".*(?:Overfull|Underfull|LaTeX Warning:|Package hyperref Warning:|Missing character).*",
                log)
            if warnings:
                raise RuntimeError(f"Review {build / (stem + '.log')}:\n" + "\n".join(warnings))
            shutil.copyfile(build / f"{stem}.pdf", DESTINATION / filename)
            print(f"Built {filename}", flush=True)

    with zipfile.ZipFile(DESTINATION / "latex-source.zip", "w", zipfile.ZIP_DEFLATED) as archive:
        for path in sorted(SOURCE.iterdir()):
            if not path.name.startswith(".") and path.suffix in {".tex", ".py", ".md"}:
                archive.write(path, f"source/{path.name}")
        archive.write(DESTINATION / "README.md", "README.md")
    print("Bundled latex-source.zip", flush=True)


if __name__ == "__main__":
    main()
