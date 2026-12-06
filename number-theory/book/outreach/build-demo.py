"""Build or check the public teaching demo from the book and website sources."""

import argparse
from io import BytesIO
from pathlib import Path
from tempfile import NamedTemporaryFile
from zipfile import ZIP_DEFLATED, BadZipFile, ZipFile, ZipInfo


OUTREACH = Path(__file__).resolve().parent
BOOK = OUTREACH.parent
PUBLIC = BOOK.parent / "website" / "public"
ASSETS = "demo-assets"
BUNDLE = f"{ASSETS}/patterns-proofs-and-primes-demo.zip"
FOLDER = "Patterns-Proofs-and-Primes-Demo"
LABS = (
    "02_modular_necklaces_and_groups",
    "11_farey_fractions_and_ford_circles",
    "12_bresenham_and_continued_fractions",
)


def offline_page():
    page = (PUBLIC / "demo.html").read_text(encoding="utf-8")
    download = f'data-bundle href="{BUNDLE}" download>Download demo (ZIP)'
    if page.count(download) != 1:
        raise ValueError("The tour needs one bundle download link.")
    page = page.replace(download, f'href="{ASSETS}/course-overview.pdf">Read the overview (PDF)')
    return page.encode("utf-8")


def bundle_files(mirrors):
    files = {"START-HERE.html": offline_page(), **mirrors}
    for name in (f"{ASSETS}/tour.css", f"{ASSETS}/pictures.js", "favicon.svg"):
        files[name] = (PUBLIC / name).read_bytes()
    book_files = {"course-packet.pdf": BOOK / "patterns_proofs_primes.pdf"}
    for stem in LABS:
        name = f"{stem}.ipynb"
        book_files[name] = BOOK / "notebooks" / name
        figure = f"notebook-figures/{stem}.png"
        files[figure] = (PUBLIC / figure).read_bytes()
    for name, source in book_files.items():
        files[name] = source.read_bytes()
        if (PUBLIC / name).read_bytes() != files[name]:
            raise ValueError(f"The public {name} differs from {source}. Synchronize it first.")
    return {f"{FOLDER}/{name}": data for name, data in files.items()}


def archive_matches(path, files):
    if path.exists():
        try:
            with ZipFile(path) as archive:
                names = archive.namelist()
                return (len(names) == len(files) and set(names) == files.keys()
                        and all(archive.read(name) == data for name, data in files.items()))
        except (BadZipFile, EOFError):
            pass
    return False


def write_file(path, data):
    with NamedTemporaryFile(dir=path.parent, delete=False) as tmp:
        tmp.write(data)
    Path(tmp.name).replace(path)


def build_archive(files):
    buffer = BytesIO()
    with ZipFile(buffer, "w") as archive:
        for name, data in sorted(files.items()):
            entry = ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, data, compress_type=ZIP_DEFLATED, compresslevel=9)
    return buffer.getvalue()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify the published files without changing them.")
    args = parser.parse_args()
    mirrors = {
        f"{ASSETS}/front-cover.png": (BOOK / "cover/front-cover.png").read_bytes(),
        f"{ASSETS}/course-overview.pdf": (OUTREACH / "course-demo-overview.pdf").read_bytes(),
        f"{ASSETS}/necklace-class.pdf": (OUTREACH / "necklace-class.pdf").read_bytes(),
    }
    files = bundle_files(mirrors)
    stale = [name for name, data in mirrors.items()
             if not (PUBLIC / name).is_file() or (PUBLIC / name).read_bytes() != data]
    archive_ok = archive_matches(PUBLIC / BUNDLE, files)
    if args.check and (stale or not archive_ok):
        parser.exit(1, "Out of date: " + ", ".join(stale + ([] if archive_ok else [BUNDLE])) + "\n")
    for name in stale:
        write_file(PUBLIC / name, mirrors[name])
    if not archive_ok:
        write_file(PUBLIC / BUNDLE, build_archive(files))
    print(f"Verified {len(files)} teaching demo files in {BUNDLE}")


if __name__ == "__main__":
    main()
