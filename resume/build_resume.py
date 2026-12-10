"""Builds the resume as PDF (reportlab) and DOCX (python-docx) from one content structure.

Run from the site repository root:  python resume/build_resume.py
Outputs: resume/Ajit_Hazari_Resume.pdf, resume/Ajit_Hazari_Resume.docx, and a copy of the PDF in assets/.
"""
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, ListFlowable, ListItem, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt, RGBColor

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent

NAME = "AJIT HAZARI"
TITLE = "Senior QA Automation Engineer | SDET | Senior Quality Analyst"
CONTACT = "Gurugram, India | +91-9873242562 | ajithazari00@gmail.com | linkedin.com/in/thatsajit | github.com/ThatsAjit | thatsajit.github.io"

SUMMARY = (
    "Senior QA Automation Engineer with 8+ years of experience in manual testing, test automation, API testing, "
    "accessibility testing, defect management, UAT coordination and Agile delivery across Banking, Finance, Logistics, "
    "E-commerce, Healthcare and Government SaaS domains. Designs and maintains BDD automation frameworks in Selenium "
    "WebDriver (Java, TestNG, Cucumber, Page Object Model) and Playwright (C#/.NET, Reqnroll), automates REST APIs with "
    "REST Assured, Postman and Swagger UI, validates data with SQL on PostgreSQL and MySQL, and integrates suites into "
    "GitHub Actions, Jenkins and Azure DevOps CI/CD pipelines. Currently leads a team of 7 QA engineers on a US county "
    "property tax and CAMA platform. Maintains a public portfolio of 33 open-source automation frameworks with 500+ "
    "automated test cases, including an AI-assisted Selenium framework built on the Anthropic Claude SDK (self-healing "
    "locators, failure triage, scenario drafting). Uses AI-assisted tools (GitHub Copilot, ChatGPT, Claude, Claude Code, "
    "Playwright MCP) to accelerate test design, test data creation and automation scripting. Awarded \"Pillar of "
    "Excellence\" for outstanding project contribution."
)

COMPETENCIES = (
    "Test Automation Framework Design | Test Strategy & Test Planning | SDLC & STLC | Agile Scrum | Shift-Left Testing | "
    "Risk-Based Testing | Regression Suite Management | REST API Testing | Database / SQL Testing | Cross-Browser Testing | "
    "WCAG 2.1 / Section 508 Accessibility | CI/CD Quality Gates | Defect Lifecycle Management | UAT Coordination | "
    "Requirement Traceability (RTM) | Team Leadership | AI-Assisted Testing | Monorepo & Multi-Project CI Design"
)

SKILLS = [
    ("Testing Types", "Functional, Regression, Integration, System, SIT, Smoke, Sanity, UAT, End-to-End, Cross-Browser, API, Database, Accessibility"),
    ("Automation", "Selenium WebDriver, Playwright, TestNG, JUnit, NUnit, Cucumber BDD (Gherkin), Reqnroll, Page Object Model, Hybrid and Data-Driven Frameworks, Maven, Self-Healing Locators"),
    ("API Testing", "REST Assured, Postman, Swagger UI / OpenAPI, WireMock (embedded API stubs, scenario states, response templating), JSON Schema validation, REST, JSON"),
    ("Languages", "Java, C#, SQL, JavaScript (test tooling)"),
    ("CI/CD & Version Control", "GitHub Actions (matrix builds, change-aware pipelines, artifacts), Jenkins, Azure DevOps, Git, git subtree, GitLab, Linux, PuTTY, WinSCP, Control-M"),
    ("Test Management", "Jira, Azure DevOps (Boards, Test Plans), Confluence, HP ALM, aqua ALM"),
    ("Databases", "PostgreSQL, MySQL"),
    ("Accessibility", "Axe-Core, WAVE, Narrator, Magnifier, WCAG 2.1 / Section 508"),
    ("AI-Assisted Testing", "Anthropic Claude SDK (Java), Claude Code, GitHub Copilot, ChatGPT, Google Gemini, Cursor AI, Playwright Codegen, Playwright MCP, prompt engineering for test design, test data and locator repair"),
]

PORTFOLIO_INTRO = (
    "Public, CI-verified test automation portfolio at thatsajit.github.io (source: github.com/ThatsAjit). "
    "Every repository is BDD (Gherkin features, Page Objects or API service classes, per-scenario context injection) "
    "with a GitHub Actions workflow that runs the suite on every push."
)
PORTFOLIO = [
    "30 framework repositories across 10 business domains (E-commerce, Banking, Healthcare, Logistics, Insurance, "
    "Enterprise/CRM, Mobile services, Reservation systems, Drug management, OTT platforms) x 3 frameworks: Selenium + Java (Cucumber), "
    "Playwright + C# (Reqnroll), REST Assured + Java (Cucumber); 500+ automated test cases, all pipelines green.",
    "AI-assisted frameworks on the Anthropic Claude SDKs (Java and C#): ai-assisted-selenium-java and "
    "ai-assisted-playwright-dotnet repair broken locators from element intent and the live DOM; ai-assisted-restassured-java "
    "repairs renamed or moved response fields from the response body; all three attach a failure triage to the report and "
    "draft Gherkin scenarios from plain-English requirements using existing steps, with heuristic offline modes so CI stays green.",
    "API suites run against public demo APIs (Restful Booker, DummyJSON, OrangeHRM with CSRF session login) or "
    "embedded WireMock stubs with scenario states and response templating; responses validated against JSON schemas; "
    "HTTP transcript attached to every scenario.",
    "Umbrella repositories (web-testing-portfolio, api-testing-portfolio) merging all frameworks with git subtree, "
    "history preserved, with a change-aware GitHub Actions matrix that runs only the frameworks a push touched.",
    "Portfolio site built as a static GitHub Pages app: filterable gallery by testing type, framework and domain, "
    "per-repository test case lists generated from the feature files, live CI badges.",
]

EXPERIENCE = [
    {
        "title": "Senior Quality Analyst", "when": "Nov 2024 - Present",
        "org": "Mobile Programming India Pvt. Ltd., Gurugram | Client: Catalis - Tax & CAMA Platform (Government SaaS, US county tax collection)",
        "bullets": [
            "Lead a team of 7 QA engineers; own test planning, estimation, execution and release sign-off across sprint-end and release regression cycles.",
            "Design and execute manual, functional, integration, regression, UAT and accessibility tests (WCAG 2.1, Axe-Core) for tax billing, payments, distribution, chargeback and tax roll certification workflows.",
            "Develop and maintain automation scripts in C# and Java using Playwright and Selenium WebDriver; automate REST APIs via Swagger UI and Postman; validate results with SQL on PostgreSQL.",
            "Verify financial reports against database totals; log and track defects in Jira and aqua ALM; maintain smoke and regression suites for multiple US county tenants.",
            "Collaborate with developers, BAs, product owners and SMEs in Agile Scrum; contribute RCA documentation and production release validation.",
            "Use GitHub Copilot, ChatGPT, Claude and Claude Code to accelerate test case design, test data generation and automation scripting.",
        ],
    },
    {
        "title": "Senior Software Test Engineer", "when": "Dec 2022 - May 2024",
        "org": "Diverse Lynx India Pvt. Ltd., Noida | Client: Deutsche Bank - Data Feed Onboarding (Banking)",
        "bullets": [
            "Validated client data-feed onboarding end-to-end through the IDG technical release and NOVA business release stages against Deutsche Bank requirements.",
            "Built and maintained a Selenium WebDriver automation framework (Java, TestNG, Cucumber BDD, JUnit, Maven); automated critical business and end-to-end scenarios.",
            "Automated REST API tests with REST Assured (Core Java) and Postman; performed functional, regression, SIT, sanity and UAT testing.",
            "Integrated automation into Jenkins CI/CD pipelines; executed suites on Linux via PuTTY/WinSCP; monitored batch jobs in Control-M.",
            "Managed the defect lifecycle in Jira and HP ALM; coordinated with business and development teams for release validation.",
        ],
    },
    {
        "title": "Senior Software Test Engineer", "when": "Dec 2017 - Nov 2022",
        "org": "Excotron Solution Pvt. Ltd., Bengaluru | Clients: ParcelHero (Logistics, UK); Callaway Golf / OGIO (E-commerce, US)",
        "bullets": [
            "Developed and maintained Selenium WebDriver automation scripts (Java, TestNG, Maven) for courier booking, multi-carrier rate selection and e-commerce checkout flows, reducing manual regression effort.",
            "Performed requirement analysis, test planning, test case design, execution and defect tracking for functional, integration and regression cycles.",
            "Executed API testing with Postman and cross-browser testing on Chrome, Firefox and Edge.",
            "Participated in Agile ceremonies (sprint planning, reviews, retrospectives) and supported release management.",
        ],
    },
]

CERTS = [
    "Master Playwright C# (.NET) - Udemy, 2026",
    "GenAI QA Automation Certification - Udemy, 2026",
    "The Complete Jenkins DevOps CI/CD Pipeline Bootcamp - Udemy, 2026",
    "AI Engineer Agentic Track: The Complete Agent & MCP Course - Udemy, 2026",
    "GitHub Copilot - The Complete Guide - Udemy, 2026",
    "AI Coder: Complete Claude Code & Coding Agents Course - Udemy, 2026",
    "Playwright E2E Test Automation with AI for Beginners - Udemy, 2026",
]
ACHIEVEMENTS = [
    "Awarded \"Pillar of Excellence\" for outstanding project contribution.",
    "Recognised for successful project delivery and continuous quality improvements across regulated, high-compliance domains.",
    "Published a 33-repository open-source automation portfolio (Selenium, Playwright, REST Assured, three AI-assisted) with CI on every repository.",
]
EDUCATION = [
    "MBA (Marketing & Finance) - Lovely Professional University, Punjab, 2016",
    "B.Tech (Electronics & Telecommunication Engineering) - College of Engineering Bhubaneswar, BPUT, Odisha, 2012",
]
DOMAINS = "Banking | Finance | Logistics | E-commerce | Healthcare | Insurance | Government SaaS (Tax & CAMA)"


# ----------------------------------------------------------------------------------------------- PDF
def build_pdf(path: Path) -> None:
    navy = colors.HexColor("#1f3864")
    base = ParagraphStyle("base", fontName="Helvetica", fontSize=9.4, leading=12.2)
    name = ParagraphStyle("name", parent=base, fontName="Helvetica-Bold", fontSize=17, leading=20, alignment=TA_CENTER, textColor=navy)
    title = ParagraphStyle("title", parent=base, fontName="Helvetica-Bold", fontSize=10.5, leading=13, alignment=TA_CENTER)
    contact = ParagraphStyle("contact", parent=base, fontSize=8.8, alignment=TA_CENTER, textColor=colors.HexColor("#333333"))
    heading = ParagraphStyle("heading", parent=base, fontName="Helvetica-Bold", fontSize=10.5, leading=13, textColor=navy, spaceBefore=7, spaceAfter=1)
    job = ParagraphStyle("job", parent=base, fontName="Helvetica-Bold", fontSize=9.8)
    org = ParagraphStyle("org", parent=base, fontName="Helvetica-Oblique", fontSize=9, textColor=colors.HexColor("#333333"))
    bullet = ParagraphStyle("bullet", parent=base, leftIndent=0)

    def section(text):
        return [Paragraph(text, heading), HRFlowable(width="100%", thickness=0.8, color=navy, spaceAfter=3)]

    def bullets(items):
        return ListFlowable([ListItem(Paragraph(i, bullet), leftIndent=10, value="•") for i in items],
                            bulletType="bullet", start="•", leftIndent=10, bulletFontSize=8, spaceBefore=1)

    story = [Paragraph(NAME, name), Paragraph(TITLE, title), Paragraph(CONTACT, contact), Spacer(1, 2)]
    story += section("PROFESSIONAL SUMMARY") + [Paragraph(SUMMARY, base)]
    story += section("CORE COMPETENCIES") + [Paragraph(COMPETENCIES, base)]
    story += section("TECHNICAL SKILLS") + [Paragraph(f"<b>{k}:</b> {v}", base) for k, v in SKILLS]
    story += section("OPEN-SOURCE AUTOMATION PORTFOLIO") + [Paragraph(PORTFOLIO_INTRO, base), bullets(PORTFOLIO)]
    story += section("PROFESSIONAL EXPERIENCE")
    for e in EXPERIENCE:
        t = Table([[Paragraph(e["title"], job), Paragraph(f"<b>{e['when']}</b>", ParagraphStyle("r", parent=base, alignment=2))]],
                  colWidths=["75%", "25%"])
        t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                               ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 3), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
        story += [t, Paragraph(e["org"], org), bullets(e["bullets"])]
    story += section("CERTIFICATIONS") + [bullets(CERTS)]
    story += section("ACHIEVEMENTS") + [bullets(ACHIEVEMENTS)]
    story += section("EDUCATION") + [bullets(EDUCATION)]
    story += section("DOMAIN EXPERTISE") + [Paragraph(DOMAINS, base)]

    doc = SimpleDocTemplate(str(path), pagesize=A4, leftMargin=16 * mm, rightMargin=16 * mm, topMargin=12 * mm, bottomMargin=12 * mm,
                            title="Ajit Hazari - Resume", author="Ajit Hazari", subject=TITLE)
    doc.build(story)


# ---------------------------------------------------------------------------------------------- DOCX
def build_docx(path: Path) -> None:
    d = Document()
    for s in d.sections:
        s.left_margin = s.right_margin = Pt(46)
        s.top_margin = s.bottom_margin = Pt(36)
    style = d.styles["Normal"]
    style.font.name = "Calibri"
    style.font.size = Pt(10)
    navy = RGBColor(0x1F, 0x38, 0x64)

    def para(text, bold=False, italic=False, size=None, align=None, color=None, space_after=2):
        p = d.add_paragraph()
        r = p.add_run(text)
        r.bold, r.italic = bold, italic
        if size:
            r.font.size = Pt(size)
        if color:
            r.font.color.rgb = color
        if align is not None:
            p.alignment = align
        p.paragraph_format.space_after = Pt(space_after)
        return p

    def heading(text):
        p = para(text, bold=True, size=11, color=navy, space_after=0)
        p.paragraph_format.space_before = Pt(8)
        # bottom border
        from docx.oxml import OxmlElement
        from docx.oxml.ns import qn
        pPr = p._p.get_or_add_pPr()
        pbdr = OxmlElement("w:pBdr")
        bottom = OxmlElement("w:bottom")
        for k, v in (("w:val", "single"), ("w:sz", "6"), ("w:space", "1"), ("w:color", "1F3864")):
            bottom.set(qn(k), v)
        pbdr.append(bottom)
        pPr.append(pbdr)

    def bullets(items):
        for i in items:
            p = d.add_paragraph(i, style="List Bullet")
            p.paragraph_format.space_after = Pt(1)

    para(NAME, bold=True, size=18, align=WD_ALIGN_PARAGRAPH.CENTER, color=navy, space_after=0)
    para(TITLE, bold=True, size=11, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=0)
    para(CONTACT, size=9, align=WD_ALIGN_PARAGRAPH.CENTER)
    heading("PROFESSIONAL SUMMARY"); para(SUMMARY)
    heading("CORE COMPETENCIES"); para(COMPETENCIES)
    heading("TECHNICAL SKILLS")
    for k, v in SKILLS:
        p = d.add_paragraph()
        p.add_run(k + ": ").bold = True
        p.add_run(v)
        p.paragraph_format.space_after = Pt(1)
    heading("OPEN-SOURCE AUTOMATION PORTFOLIO"); para(PORTFOLIO_INTRO); bullets(PORTFOLIO)
    heading("PROFESSIONAL EXPERIENCE")
    for e in EXPERIENCE:
        p = d.add_paragraph()
        p.add_run(e["title"]).bold = True
        p.add_run("\t" + e["when"]).bold = True
        p.paragraph_format.tab_stops.add_tab_stop(Pt(470), alignment=2)
        p.paragraph_format.space_after = Pt(0)
        para(e["org"], italic=True, size=9.5)
        bullets(e["bullets"])
    heading("CERTIFICATIONS"); bullets(CERTS)
    heading("ACHIEVEMENTS"); bullets(ACHIEVEMENTS)
    heading("EDUCATION"); bullets(EDUCATION)
    heading("DOMAIN EXPERTISE"); para(DOMAINS)
    d.save(str(path))


if __name__ == "__main__":
    pdf = HERE / "Ajit_Hazari_Resume.pdf"
    build_pdf(pdf)
    build_docx(HERE / "Ajit_Hazari_Resume.docx")
    (ROOT / "assets").mkdir(exist_ok=True)
    (ROOT / "assets" / "Ajit_Hazari_Resume.pdf").write_bytes(pdf.read_bytes())
    print("built", pdf)
