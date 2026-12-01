"""Regenerates sitemap.xml from every .html page in the site (run from the repository root).

    python scripts/build_sitemap.py

Add a page anywhere under the repo (e.g. projects/foo.html) and rerun; it is listed automatically with
its last git commit date as <lastmod>. The home page is listed first with the highest priority.
"""
import subprocess
from datetime import date
from pathlib import Path

DOMAIN = "https://thatsajit.github.io"
ROOT = Path(__file__).resolve().parent.parent
SKIP_DIRS = {".git", "node_modules", "scripts", "resume"}


def lastmod(path: Path) -> str:
    try:
        out = subprocess.check_output(["git", "log", "-1", "--format=%cs", "--", str(path)], cwd=ROOT, text=True).strip()
        return out or date.today().isoformat()
    except Exception:
        return date.today().isoformat()


def url_for(path: Path) -> str:
    rel = path.relative_to(ROOT).as_posix()
    if rel == "index.html":
        return DOMAIN + "/"
    if rel.endswith("/index.html"):
        return f"{DOMAIN}/{rel[:-len('index.html')]}"
    return f"{DOMAIN}/{rel}"


pages = sorted(p for p in ROOT.rglob("*.html") if not (set(p.relative_to(ROOT).parts[:-1]) & SKIP_DIRS))
pages.sort(key=lambda p: (p.name != "index.html" or p.parent != ROOT, str(p)))

lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for p in pages:
    home = p == ROOT / "index.html"
    lines += ["  <url>", f"    <loc>{url_for(p)}</loc>", f"    <lastmod>{lastmod(p)}</lastmod>",
              f"    <changefreq>{'weekly' if home else 'monthly'}</changefreq>", f"    <priority>{'1.0' if home else '0.7'}</priority>", "  </url>"]
lines.append("</urlset>")
(ROOT / "sitemap.xml").write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"sitemap.xml: {len(pages)} page(s)")
