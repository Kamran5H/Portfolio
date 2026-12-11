"""Rebuild the public CV (PDF) and an editable Word copy from one content list.

Requires reportlab, Pillow and python-docx. Facts come only from the owner's
Dec 2026 CV (Kamran-Ashraf-CV-Dec-2026.docx) and certificates.
Public version: email and links only. No phone number, no street addresses.

Usage: python scripts/generate_cv.py [docx_output_dir]
The PDF goes to public/cv/. The .docx is NOT written under public/ (everything
there is published); it defaults to scratch/cv/ (git-ignored).
"""
import sys
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, KeepTogether, Table, TableStyle
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = Path(__file__).resolve().parent.parent
NAME = "Muhammad Kamran Ashraf"
TAGLINE = "MPhil Chemistry Researcher | Computational Electrocatalysis and Scientific Software"
EMAIL = "chkamran32b@gmail.com"
LINKS = [
    ("https://kamranashraf.is-a.dev", "kamranashraf.is-a.dev"),
    ("https://github.com/Kamran5H", "github.com/Kamran5H"),
    ("https://orcid.org/0009-0003-2997-2954", "ORCID 0009-0003-2997-2954"),
    ("https://www.linkedin.com/in/kamran-ashraf-762a21363/", "linkedin.com/in/kamran-ashraf-762a21363"),
]
D = "\u2013"  # en dash for ranges

# ---- Content -------------------------------------------------------------
# ("entry", title, organisation, date, [bullets]) | ("bullets", [str]) | ("kv", label, text) | ("text", str)
PROFILE = (
    "MPhil Chemistry student at Quaid-i-Azam University, Islamabad, working under Prof. Dr. Safeer Ahmed "
    "on the electrocatalytic activity of NiCo-MOF with a cerium redox couple for Zn-air batteries, "
    "using density functional theory (Quantum ESPRESSO). "
    "BS Chemistry, School of Chemistry, University of the Punjab (CGPA 2.97), with undergraduate "
    "research in nanomaterial synthesis for dye degradation and electrochemical sensing. "
    "Experience teaching chemistry at secondary level and writing scientific research software in Python."
)
INTERESTS = "Electrocatalysis for Zn-air batteries; density functional theory (DFT) modelling; energy materials (MOFs, oxides); scientific software for research."
SECTIONS = [
    ("Education", [
        ("entry", "MPhil Chemistry", "Quaid-i-Azam University, Islamabad", f"2025 {D} Present", [
            "Thesis: Tuning the Electrocatalytic Activity of NiCo-MOF through Cerium Redox Couple for Zn Air Battery: A DFT Study. Supervisor: Prof. Dr. Safeer Ahmed."]),
        ("entry", "BS Chemistry (4 years)", "School of Chemistry, University of the Punjab, Lahore", f"Session 2020 {D} 2024", [
            "CGPA 2.97; marks 4855 / 7400 (65.50%). Degree issued 23 Apr 2025; attested by HEC.",
            "Research/Thesis (Chem 400): grade A in both final semesters.",
            "Physical chemistry electives: Colloids, Surface Chemistry, Molecular Spectroscopy, Solution Chemistry, "
            "Polymer Chemistry, UV and Raman Spectroscopy, Photochemistry, Nuclear Chemistry.",
            "Semesters I\u2013IV exempted on the basis of the Associate Degree in Science. Medium of instruction: English."]),
        ("entry", "Associate Degree in Science", "Govt. Postgraduate College, Okara (University of the Punjab)", f"2020 {D} 2022", [
            "418 / 800, II Division."]),
        ("entry", "Intermediate (HSSC), Pre-Medical", "BISE Sahiwal; Govt. Associate College, Okara", "2020", [
            "960 / 1100, Grade A+."]),
        ("entry", "Secondary School Certificate, Science", "BISE Sahiwal; Govt. High School, Okara", "2017", [
            "917 / 1100, Grade A+."]),
    ]),
    ("Research Experience", [
        ("entry", "MPhil Research", "Quaid-i-Azam University, Islamabad. Supervisor: Prof. Dr. Safeer Ahmed", f"2025 {D} Present", [
            "DFT study of Ce-doped NiCo-MOF as an electrocatalyst for Zn-air batteries, using Quantum ESPRESSO."]),
        ("entry", "BS Research Projects", "School of Chemistry, University of the Punjab, Lahore", f"2023 {D} 2024", [
            "Green synthesis of CaO nanoparticles for dye degradation (supervisor: Dr. Imran Din).",
            "CaO nanoparticles for electrochemical urea sensing (supervisor: Prof. Dr. Adeel Afzal).",
            "Cu-supported TiO<sub>2</sub> catalysts for methyl orange degradation."]),
    ]),
    ("Workshops, Symposia and Courses", [
        ("bullets", [
            "AI Workshop: Building with LLMs, From Prompts to Agents. Jobskillshare.org, 24 Nov 2026.",
            f"Training Workshop: Writing Research Papers / Thesis using LaTeX (4th batch). PASTIC, 7{D}8 Oct 2026.",
            "One-day Symposium on Nuclear Technology in Pakistan. Pakistan Nuclear Society, University of the Punjab, 18 Oct 2023.",
            "Tajweed-ul-Quran Course, Ramadan 1445 AH. Sheikh Zayed Islamic Centre, University of the Punjab, 2024."]),
    ]),
    ("Awards and Recognition", [
        ("bullets", [
            "First Position, Naat Competition, Pioneers Festival 2024. Islami Jamiat Talba, Punjab University, 2024.",
            "Certificate of Appreciation, 1st National Inter-University Naat Competition. Green International University, Lahore, 27 Sep 2024.",
            "First Position, Kalam-e-Iqbal. Govt. Graduate College for Boys, Tandlianwala, 30 Mar 2022."]),
    ]),
    ("Skills", [
        ("kv", "Computational", "Quantum ESPRESSO (DFT); Python (NumPy, SciPy, pandas); Origin; LaTeX (Overleaf); MS Office."),
        ("kv", "Laboratory", f"PalmSens potentiostat; UV{D}Vis and IR spectroscopy; spectrophotometer; polarimeter; viscometer; microwave synthesis."),
        ("kv", "Software", "TypeScript / JavaScript; React / Next.js; FastAPI; Electron; SQLite; PostgreSQL; Git."),
        ("kv", "Languages", "English (proficiency letter, University of the Punjab); Urdu; Punjabi."),
    ]),
    ("Teaching and Professional Experience", [
        ("entry", "Chemistry Teacher, Matric and Inter", "Unique Science Academy, Unique Johar View Campus, Lahore", f"11 Jan 2024 {D} 21 Feb 2025", []),
        ("entry", "Internship, CM Internship Programme", "PAFDA", f"23 Dec 2024 {D} 5 Jun 2025", []),
        ("entry", "Visiting Science Teacher, Secondary Wing", "The Educators Noor Campus (a project of the Beaconhouse School System), Okara", f"3 Jan 2019 {D} 9 Jan 2022", [
            "Taught Chemistry, Physics and Mathematics to matric classes; organised and mentored students for Naat and speech competitions."]),
        ("entry", "Private Tutoring", "Cambridge students; Beaconhouse students; Oxford Academy; Sunshine Academy", f"2020 {D} 2024", []),
    ]),
    ("Research Software Developed", [
        ("text", "Sole developer of all projects below; source code at github.com/Kamran5H except where noted."),
        ("bullets", [
            "Computational Chemistry Workspace (Python): developed workflows for Quantum ESPRESSO and ORCA modelling (private repository; details on request).",
            "Articles Downloader (Python, SQLite): developed a literature-discovery application that searches nine scholarly sources, ranks results, filters by journal quartile and exports open-access PDFs and citations (BibTeX, RIS) to reference managers.",
            "ReviewForge (Python): developed a config-driven pipeline for reproducible academic review drafts.",
            "Research Daybook: developed an offline, single-file laboratory journal for research notes.",
            "Early Coding Archive (Python): built a machine-learning model for boiling points and first Tkinter tools."]),
    ]),
    ("Other Software Developed", [
        ("bullets", [
            "QAU Kalam (FastAPI, PostgreSQL, Azure): developed and deployed a university platform for student conversations, mentorship and campus information, live at qaukalam.me.",
            "Subah TaskBook (Electron): developed an offline daily planner that carries unfinished tasks forward, with a reflective journal.",
            "AI-Coding (Node.js): developed a local coding agent with streamed responses and human approval before shell commands.",
            "Humanizer Pro and Quidian Media Downloader (Python): developed a text-editing tool with configurable language-model providers, and media and playlist download workflows using yt-dlp, aria2c and FFmpeg."]),
    ]),
    ("Service and Leadership", [
        ("bullets", [
            "Class representative throughout the BS programme; Excellent Member of the Naat Society, University of the Punjab.",
            "Coordinated Sports Mela 2023 (PU School of Chemistry); member of the Annual Dinner committee (Dec 2024); guided MPhil entry-test preparation for QAU.",
            f"Member: LTOD Literary Society (QAU); Pioneer Debating Society and Student Readers Society (PU); University Hub Pakistan (2023{D}24)."]),
    ]),
]
FOOTNOTE = "References, certificates and academic records are available on request."

# ---- PDF -----------------------------------------------------------------
FONTS = Path("C:/Windows/Fonts")
if (FONTS / "calibri.ttf").exists():
    pdfmetrics.registerFont(TTFont("CV", str(FONTS / "calibri.ttf")))
    pdfmetrics.registerFont(TTFont("CVBold", str(FONTS / "calibrib.ttf")))
    pdfmetrics.registerFontFamily("CV", normal="CV", bold="CVBold", italic="CV", boldItalic="CVBold")
else:
    pdfmetrics.registerFontFamily("CV", normal="Helvetica", bold="Helvetica-Bold", italic="Helvetica-Oblique", boldItalic="Helvetica-BoldOblique")
FONT = "CV" if "CV" in pdfmetrics.getRegisteredFontNames() else "Helvetica"
BOLD = "CVBold" if "CVBold" in pdfmetrics.getRegisteredFontNames() else "Helvetica-Bold"
INK = colors.HexColor("#1b242d")
MUTED = colors.HexColor("#4a5763")
ACCENT = colors.HexColor("#174f42")
st = {
    "name": ParagraphStyle("name", fontName=BOLD, fontSize=22, leading=26, textColor=colors.black, spaceAfter=2),
    "tag": ParagraphStyle("tag", fontName=FONT, fontSize=10.5, leading=14, textColor=INK, spaceAfter=3),
    "contact": ParagraphStyle("contact", fontName=FONT, fontSize=9, leading=12.5, textColor=MUTED, spaceAfter=1),
    "h": ParagraphStyle("h", fontName=BOLD, fontSize=10.5, leading=13, textColor=ACCENT, spaceBefore=0, spaceAfter=0, keepWithNext=True),
    "body": ParagraphStyle("body", fontName=FONT, fontSize=9.5, leading=12.4, textColor=INK, spaceAfter=2.5),
    "title": ParagraphStyle("title", fontName=BOLD, fontSize=9.8, leading=12.4, textColor=colors.black),
    "date": ParagraphStyle("date", fontName=FONT, fontSize=9.3, leading=12.4, textColor=MUTED, alignment=2),
    "org": ParagraphStyle("org", fontName=FONT, fontSize=9.3, leading=12, textColor=MUTED, spaceAfter=1),
    "bullet": ParagraphStyle("bullet", fontName=FONT, fontSize=9.5, leading=12.2, textColor=INK, leftIndent=11, bulletIndent=1, spaceAfter=1.2),
    "foot": ParagraphStyle("foot", fontName=FONT, fontSize=9, leading=12, textColor=MUTED, spaceBefore=7),
}
W = A4[0] - 2 * 46 - 12  # frame width after ReportLab's default 6 pt padding per side


def esc(t):
    # keep the only inline tag we use (<sub>) while escaping everything else
    return escape(t).replace("&lt;sub&gt;", "<sub>").replace("&lt;/sub&gt;", "</sub>")


def link(url, label):
    return '<link href="' + escape(url) + '" color="#174f42">' + escape(label) + "</link>"


def bullet_para(t):
    return Paragraph(esc(t), st["bullet"], bulletText="\u2022")


def heading(text):
    rule = Table([[Paragraph(esc(text.upper()), st["h"])]], colWidths=[W], hAlign="LEFT")
    rule.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, -1), 0.6, ACCENT),
                              ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                              ("TOPPADDING", (0, 0), (-1, -1), 8), ("BOTTOMPADDING", (0, 0), (-1, -1), 1.5)]))
    return rule


def build_pdf(out):
    story = [Paragraph(NAME, st["name"]), Paragraph(esc(TAGLINE), st["tag"]),
             Paragraph("Islamabad, Pakistan | " + link("mailto:" + EMAIL, EMAIL), st["contact"]),
             Paragraph(" | ".join(link(u, l) for u, l in LINKS), st["contact"]),
             KeepTogether([heading("Profile"), Paragraph(esc(PROFILE), st["body"]),
                           Paragraph("<b>Research interests:</b> " + esc(INTERESTS), st["body"])])]
    for title, items in SECTIONS:
        blocks = []  # each block is a list of flowables that must stay together
        for it in items:
            if it[0] == "entry":
                _, t, org, date, bl = it
                row = Table([[Paragraph(esc(t), st["title"]), Paragraph(esc(date), st["date"])]], colWidths=[W - 118, 118], hAlign="LEFT")
                row.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                                         ("TOPPADDING", (0, 0), (-1, -1), 3), ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                                         ("VALIGN", (0, 0), (-1, -1), "TOP")]))
                blocks.append([row, Paragraph(esc(org), st["org"])] + [bullet_para(b) for b in bl])
            elif it[0] == "bullets":
                blocks.extend([bullet_para(b)] for b in it[1])
            elif it[0] == "kv":
                blocks.append([Paragraph("<b>" + esc(it[1]) + ":</b> " + esc(it[2]), st["body"])])
            elif it[0] == "text":
                blocks.append([Paragraph(esc(it[1]), st["org"])])
        story.append(KeepTogether([heading(title)] + blocks[0]))
        for blk in blocks[1:]:
            story.append(KeepTogether(blk))
    story.append(Paragraph(esc(FOOTNOTE), st["foot"]))

    def footer(c, doc):
        c.saveState()
        c.setFont(FONT, 8.5)
        c.setFillColor(colors.HexColor("#65717b"))
        c.drawString(46, 28, NAME + " | Curriculum vitae")
        c.drawRightString(A4[0] - 46, 28, str(doc.page))
        c.restoreState()

    doc = SimpleDocTemplate(str(out), pagesize=A4, rightMargin=46, leftMargin=46, topMargin=38, bottomMargin=44,
                            title=NAME + " - Curriculum Vitae", author=NAME,
                            subject="Curriculum vitae: computational electrocatalysis and scientific software")
    doc.build(story, onFirstPage=footer, onLaterPages=footer)


# ---- Word ----------------------------------------------------------------
def build_docx(out):
    import re
    from docx import Document
    from docx.shared import Pt, Cm, RGBColor
    from docx.enum.text import WD_TAB_ALIGNMENT
    from docx.oxml.ns import qn
    from docx.oxml import OxmlElement

    d = Document()
    sec = d.sections[0]
    sec.page_width, sec.page_height = Cm(21.0), Cm(29.7)
    sec.left_margin = sec.right_margin = Cm(1.6)
    sec.top_margin, sec.bottom_margin = Cm(1.3), Cm(1.5)
    base = d.styles["Normal"]
    base.font.name = "Calibri"
    base.element.rPr.rFonts.set(qn("w:eastAsia"), "Calibri")
    base.font.size = Pt(9.5)
    base.paragraph_format.space_after = Pt(2)
    base.paragraph_format.space_before = Pt(0)
    accent = RGBColor(0x17, 0x4F, 0x42)
    muted = RGBColor(0x4A, 0x57, 0x63)
    right_tab = sec.page_width - sec.left_margin - sec.right_margin

    def runs(par, text, bold=False, color=None, size=None):
        for part in re.split(r"(<sub>.*?</sub>)", text):
            if not part:
                continue
            r = par.add_run(re.sub(r"</?sub>", "", part))
            r.bold = bold
            r.font.subscript = part.startswith("<sub>")
            if color is not None:
                r.font.color.rgb = color
            if size:
                r.font.size = Pt(size)

    def heading(text):
        p = d.add_paragraph()
        p.paragraph_format.space_before = Pt(8)
        p.paragraph_format.keep_with_next = True
        runs(p, text.upper(), bold=True, color=accent, size=10.5)
        b = OxmlElement("w:pBdr")
        bt = OxmlElement("w:bottom")
        for k, v in (("w:val", "single"), ("w:sz", "6"), ("w:space", "1"), ("w:color", "174F42")):
            bt.set(qn(k), v)
        b.append(bt)
        p._p.get_or_add_pPr().append(b)

    def bullet(text):
        p = d.add_paragraph(style="List Bullet")
        p.paragraph_format.space_after = Pt(1)
        runs(p, text)

    runs(d.add_paragraph(), NAME, bold=True, size=22)
    runs(d.add_paragraph(), TAGLINE, size=10.5)
    runs(d.add_paragraph(), f"Islamabad, Pakistan | {EMAIL}", color=muted, size=9)
    runs(d.add_paragraph(), " | ".join(l for _, l in LINKS), color=muted, size=9)
    heading("Profile")
    runs(d.add_paragraph(), PROFILE)
    p = d.add_paragraph()
    runs(p, "Research interests: ", bold=True)
    runs(p, INTERESTS)
    for title, items in SECTIONS:
        heading(title)
        for it in items:
            if it[0] == "entry":
                _, t, org, date, bl = it
                p = d.add_paragraph()
                p.paragraph_format.space_before = Pt(3)
                p.paragraph_format.space_after = Pt(0)
                p.paragraph_format.keep_with_next = True
                p.paragraph_format.tab_stops.add_tab_stop(right_tab, WD_TAB_ALIGNMENT.RIGHT)
                runs(p, t, bold=True)
                runs(p, "\t" + date, color=muted)
                p = d.add_paragraph()
                p.paragraph_format.space_after = Pt(1)
                p.paragraph_format.keep_with_next = bool(bl)
                runs(p, org, color=muted, size=9.3)
                for b in bl:
                    bullet(b)
            elif it[0] == "bullets":
                for b in it[1]:
                    bullet(b)
            elif it[0] == "kv":
                p = d.add_paragraph()
                runs(p, it[1] + ": ", bold=True)
                runs(p, it[2])
            elif it[0] == "text":
                p = d.add_paragraph()
                p.paragraph_format.keep_with_next = True
                runs(p, it[1], color=muted, size=9.3)
    p = d.add_paragraph()
    p.paragraph_format.space_before = Pt(6)
    runs(p, FOOTNOTE, color=muted, size=9)
    d.core_properties.author = NAME
    d.core_properties.title = NAME + " - Curriculum Vitae"
    d.save(str(out))


if __name__ == "__main__":
    pdf = ROOT / "public/cv/KAMRAN-ASHRAF-CV.pdf"
    build_pdf(pdf)
    print("Public CV rebuilt:", pdf)
    out_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "scratch/cv"
    out_dir.mkdir(parents=True, exist_ok=True)
    docx_path = out_dir / "Kamran-Ashraf-CV.docx"
    build_docx(docx_path)
    print("Word copy:", docx_path)
