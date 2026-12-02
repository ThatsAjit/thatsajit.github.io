"""One-off: replaces the <title>/<meta description>/<link icon> block of index.html with the full SEO head.
Kept in the repo as the single source of the head block; edit HEAD below and rerun if the defaults change."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INDEX = ROOT / "index.html"

HEAD = r'''<!-- ===== SEO / rich previews. Single-page site: every value below is the page default. ===== -->
<title>Ajit Hazari · Senior QA Automation Engineer | SDET</title>
<meta name="description" content="Senior QA Automation Engineer / SDET, 8+ years. 33 BDD test automation frameworks in Selenium + Java, Playwright + C#, REST Assured and Claude AI, all with CI.">
<link rel="canonical" href="https://thatsajit.github.io/">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#0a0a0f">
<meta name="author" content="Ajit Hazari">

<!-- Open Graph (Facebook, LinkedIn, WhatsApp, Slack, Discord, Teams, iMessage) -->
<meta property="og:type" content="profile">
<meta property="og:site_name" content="Ajit Hazari · Test Automation Portfolio">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="https://thatsajit.github.io/">
<meta property="og:title" content="Ajit Hazari · Senior QA Automation Engineer | SDET">
<meta property="og:description" content="33 BDD test automation frameworks: Selenium + Java, Playwright + C#, REST Assured and Claude AI. 10 domains, CI on every push.">
<meta property="og:image" content="https://thatsajit.github.io/assets/og-image.jpg">
<meta property="og:image:secure_url" content="https://thatsajit.github.io/assets/og-image.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Ajit Hazari, Senior QA Automation Engineer and SDET: test automation portfolio at thatsajit.github.io">
<meta property="profile:first_name" content="Ajit">
<meta property="profile:last_name" content="Hazari">

<!-- Twitter / X card (no account handle, so twitter:site / twitter:creator are intentionally omitted) -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Ajit Hazari · Senior QA Automation Engineer | SDET">
<meta name="twitter:description" content="33 BDD test automation frameworks: Selenium + Java, Playwright + C#, REST Assured and Claude AI. 10 domains, CI on every push.">
<meta name="twitter:image" content="https://thatsajit.github.io/assets/og-image.jpg">
<meta name="twitter:image:alt" content="Ajit Hazari, Senior QA Automation Engineer and SDET: test automation portfolio at thatsajit.github.io">

<!-- Icons and manifest -->
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">

<!-- Structured data: Person + WebSite + ProfilePage (this page is the profile) + the main sections as breadcrumbs -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://thatsajit.github.io/#person",
      "name": "Ajit Hazari",
      "jobTitle": "Senior QA Automation Engineer",
      "description": "Senior QA Automation Engineer / SDET with 8+ years in test automation, API testing and accessibility testing across Banking, Finance, Logistics, E-commerce, Healthcare and Government SaaS.",
      "url": "https://thatsajit.github.io/",
      "image": "https://thatsajit.github.io/assets/avatar.png",
      "address": { "@type": "PostalAddress", "addressLocality": "Gurugram", "addressRegion": "Haryana", "addressCountry": "IN" },
      "worksFor": { "@type": "Organization", "name": "Mobile Programming India Pvt. Ltd." },
      "alumniOf": [
        { "@type": "CollegeOrUniversity", "name": "Lovely Professional University" },
        { "@type": "CollegeOrUniversity", "name": "College of Engineering Bhubaneswar, BPUT" }
      ],
      "sameAs": [
        "https://github.com/ThatsAjit",
        "https://www.linkedin.com/in/thatsajit"
      ],
      "knowsAbout": [
        "Test automation", "Selenium WebDriver", "Playwright", "REST Assured", "Cucumber BDD", "Reqnroll",
        "Java", "C#", "SQL", "API testing", "WireMock", "GitHub Actions", "Jenkins", "Azure DevOps",
        "Accessibility testing (WCAG 2.1)", "AI-assisted testing", "Anthropic Claude SDK"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://thatsajit.github.io/#website",
      "name": "Ajit Hazari · Test Automation Portfolio",
      "url": "https://thatsajit.github.io/",
      "inLanguage": "en",
      "author": { "@id": "https://thatsajit.github.io/#person" }
    },
    {
      "@type": "ProfilePage",
      "@id": "https://thatsajit.github.io/#page",
      "url": "https://thatsajit.github.io/",
      "name": "Ajit Hazari · Senior QA Automation Engineer | SDET",
      "isPartOf": { "@id": "https://thatsajit.github.io/#website" },
      "mainEntity": { "@id": "https://thatsajit.github.io/#person" },
      "primaryImageOfPage": { "@type": "ImageObject", "url": "https://thatsajit.github.io/assets/og-image.jpg", "width": 1200, "height": 630 },
      "hasPart": [
        { "@type": "SoftwareSourceCode", "name": "web-testing-portfolio", "url": "https://github.com/ThatsAjit/web-testing-portfolio", "codeRepository": "https://github.com/ThatsAjit/web-testing-portfolio", "programmingLanguage": ["Java", "C#"], "description": "16 web UI BDD frameworks (Selenium + Java, Playwright + C#) across 8 domains, merged with git subtree.", "author": { "@id": "https://thatsajit.github.io/#person" } },
        { "@type": "SoftwareSourceCode", "name": "api-testing-portfolio", "url": "https://github.com/ThatsAjit/api-testing-portfolio", "codeRepository": "https://github.com/ThatsAjit/api-testing-portfolio", "programmingLanguage": "Java", "description": "8 REST Assured + Java Cucumber BDD API frameworks, one per domain.", "author": { "@id": "https://thatsajit.github.io/#person" } },
        { "@type": "SoftwareSourceCode", "name": "ai-assisted-playwright-dotnet", "url": "https://github.com/ThatsAjit/ai-assisted-playwright-dotnet", "codeRepository": "https://github.com/ThatsAjit/ai-assisted-playwright-dotnet", "programmingLanguage": "C#", "description": "Playwright + C# Reqnroll framework with Claude: self-healing locators, failure triage and scenario drafting.", "author": { "@id": "https://thatsajit.github.io/#person" } },
        { "@type": "SoftwareSourceCode", "name": "ai-assisted-restassured-java", "url": "https://github.com/ThatsAjit/ai-assisted-restassured-java", "codeRepository": "https://github.com/ThatsAjit/ai-assisted-restassured-java", "programmingLanguage": "Java", "description": "REST Assured + Java Cucumber framework with Claude: self-healing response fields, failure triage and scenario drafting.", "author": { "@id": "https://thatsajit.github.io/#person" } },
        { "@type": "SoftwareSourceCode", "name": "ai-assisted-selenium-java", "url": "https://github.com/ThatsAjit/ai-assisted-selenium-java", "codeRepository": "https://github.com/ThatsAjit/ai-assisted-selenium-java", "programmingLanguage": "Java", "description": "Selenium + Java Cucumber framework with Claude: self-healing locators, failure triage and scenario drafting.", "author": { "@id": "https://thatsajit.github.io/#person" } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thatsajit.github.io/" },
        { "@type": "ListItem", "position": 2, "name": "Work", "item": "https://thatsajit.github.io/#work" },
        { "@type": "ListItem", "position": 3, "name": "About", "item": "https://thatsajit.github.io/#about" },
        { "@type": "ListItem", "position": 4, "name": "Experience", "item": "https://thatsajit.github.io/#experience" },
        { "@type": "ListItem", "position": 5, "name": "Contact", "item": "https://thatsajit.github.io/#contact" }
      ]
    }
  ]
}
</script>'''

s = INDEX.read_text(encoding="utf-8")
if "SEO / rich previews" in s:
    start = s.index("<!-- ===== SEO / rich previews")
    end = s.index("</script>", s.index('<script type="application/ld+json">', start)) + len("</script>")
else:
    start = s.index("<title>")
    end = s.index('</svg>">', start) + len('</svg>">')
s = s[:start] + HEAD + s[end:]
INDEX.write_text(s, encoding="utf-8", newline="\n")
m = re.search(r'<script type="application/ld\+json">(.*?)</script>', s, re.S)
json.loads(m.group(1))
print("head applied; JSON-LD valid")
