"""Buduje całkowicie samodzielny plik ./dist/ASYS_WIZJA_STANDALONE.html."""
import base64
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DIST_DIR = BASE_DIR / "dist"


def main() -> None:
    DIST_DIR.mkdir(parents=True, exist_ok=True)

    html = (BASE_DIR / "index.html").read_text(encoding="utf-8")
    checklist_js = (BASE_DIR / "checklist_61.js").read_text(encoding="utf-8")
    zip_js = (BASE_DIR / "zip_writer.js").read_text(encoding="utf-8")
    svg_bytes = (BASE_DIR / "icons" / "icon.svg").read_bytes()
    png192_bytes = (BASE_DIR / "icons" / "icon-192.png").read_bytes()

    svg_b64 = base64.b64encode(svg_bytes).decode("ascii")
    png_b64 = base64.b64encode(png192_bytes).decode("ascii")

    out = html.replace(
        '<link rel="manifest" href="manifest.webmanifest">',
        "<!-- Standalone single-file build: manifest disabled -->",
    )
    out = out.replace(
        '<link rel="icon" type="image/svg+xml" href="icons/icon.svg">',
        f'<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,{svg_b64}">',
    )
    out = out.replace(
        '<link rel="apple-touch-icon" href="icons/icon-192.png">',
        f'<link rel="apple-touch-icon" href="data:image/png;base64,{png_b64}">',
    )
    out = out.replace(
        '<script src="checklist_61.js"></script>',
        f"<script>window.__STANDALONE_FILE__ = true;</script>\n  <script>\n{checklist_js}\n  </script>",
    )
    out = out.replace(
        '<script src="zip_writer.js"></script>',
        f"<script>\n{zip_js}\n  </script>",
    )

    out_path = DIST_DIR / "ASYS_WIZJA_STANDALONE.html"
    out_path.write_text(out, encoding="utf-8")
    print(f"Built {out_path} ({out_path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
