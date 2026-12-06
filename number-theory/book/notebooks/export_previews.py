"""Export the marked figure from each freshly executed companion notebook."""

import argparse
import base64
import json
from pathlib import Path


def preview(source, executed_dir):
    def cells(path):
        return json.loads(path.read_text(encoding="utf-8"))["cells"]

    original = cells(source)
    executed = cells(executed_dir / source.name)
    for left, right in zip(original, executed, strict=True):
        if (left["cell_type"], "".join(left["source"])) != (right["cell_type"], "".join(right["source"])):
            raise ValueError(f"{source.name} has changed since execution")
    marked = [cell for cell in executed if cell["cell_type"] == "code"
              and "".join(cell["source"]).splitlines()[:1] == ["# Website preview"]]
    if len(marked) != 1:
        raise ValueError(f"{source.name} must mark one code cell with # Website preview")
    images = [output["data"]["image/png"] for output in marked[0]["outputs"]
              if "image/png" in output.get("data", {})]
    if len(images) != 1:
        raise ValueError(f"Expected one PNG in the marked cell of {source.name}")
    image = base64.b64decode("".join(images[0]))
    if not image.startswith(b"\x89PNG\r\n\x1a\n"):
        raise ValueError(f"Invalid PNG in {source.name}")
    return image


def main():
    notebook_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("executed_dir", type=Path)
    parser.add_argument("--output-dir", type=Path,
                        default=notebook_dir.parents[1] / "website/public/notebook-figures")
    args = parser.parse_args()
    figures = {source.stem: preview(source, args.executed_dir)
               for source in sorted(notebook_dir.glob("[0-9][0-9]_*.ipynb"))}
    args.output_dir.mkdir(parents=True, exist_ok=True)
    for stem, png in figures.items():
        (args.output_dir / f"{stem}.png").write_bytes(png)
    print(f"Exported {len(figures)} figures to {args.output_dir}")


if __name__ == "__main__":
    main()
