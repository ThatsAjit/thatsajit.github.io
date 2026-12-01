# thatsajit.github.io

Portfolio site for the test automation frameworks on this account, published with GitHub Pages at
https://thatsajit.github.io.

The page groups the repositories the way a project gallery does: **All Projects**, **Web Testing**
(Selenium + Java, Playwright + C#), **API Testing** (REST Assured + Java), with per-framework tabs and
a domain filter. Each card links to the repository and shows its GitHub Actions status badge.

Static HTML and JavaScript, no build step. Sections: hero, Selected Work (filterable framework gallery with the
scenario list of every repository), About, Experience, Skills, Contact.

- `repos.js`: the repository list (name, framework, domain, target, scenarios). Add a row for a new repository.
- `scenarios.js`: feature and scenario titles per repository, extracted from the `.feature` files of the local
  checkouts. Regenerate after adding scenarios.
- `assets/profile.png`: the profile photo (transparent cut-out).
- `resume/build_resume.py`: builds `Ajit_Hazari_Resume.pdf` and `.docx` from one content structure and copies the PDF
  to `assets/` for the Download CV button. Edit the content there, then run `python resume/build_resume.py`.

## SEO and rich previews

All meta tags live in the `<head>` of `index.html` (static HTML, so crawlers see them without JavaScript): title,
description, canonical, robots, theme-color, Open Graph (`og:type=profile`, 1200x630 image), Twitter card, icons,
manifest and JSON-LD (`Person`, `WebSite`, `ProfilePage`, `BreadcrumbList`). The head block is kept in
`scripts/apply_seo_head.py` (edit, then rerun it). `assets/og-image.jpg` is the share image; `robots.txt` points at
`sitemap.xml`, which `python scripts/build_sitemap.py` regenerates from every `.html` file.
