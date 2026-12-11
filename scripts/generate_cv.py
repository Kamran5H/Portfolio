"""Rebuild the public CV with ReportLab. Requires reportlab and Pillow."""
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = Path("C:/Windows/Fonts")
if (FONTS / "calibri.ttf").exists():
    pdfmetrics.registerFont(TTFont("CV", str(FONTS / "calibri.ttf")))
    pdfmetrics.registerFont(TTFont("CVBold", str(FONTS / "calibrib.ttf")))
    pdfmetrics.registerFontFamily("CV", normal="CV", bold="CVBold", italic="CV", boldItalic="CVBold")
else:
    pdfmetrics.registerFontFamily("CV", normal="Helvetica", bold="Helvetica-Bold", italic="Helvetica-Oblique", boldItalic="Helvetica-BoldOblique")
    # Windows is the authoring environment; use built-in fonts elsewhere.
FONT = "CV" if "CV" in pdfmetrics.getRegisteredFontNames() else "Helvetica"
BOLD = "CVBold" if "CVBold" in pdfmetrics.getRegisteredFontNames() else "Helvetica-Bold"
styles = {
"title": ParagraphStyle("title", fontName=BOLD,fontSize=27,leading=31,textColor=colors.black,spaceAfter=7),
"subtitle": ParagraphStyle("subtitle",fontName=FONT,fontSize=12,leading=16,textColor=colors.black,spaceAfter=9),
"contact": ParagraphStyle("contact",fontName=FONT,fontSize=9.5,leading=14,textColor=colors.HexColor("#39434d"),spaceAfter=3),
"h": ParagraphStyle("heading",fontName=BOLD,fontSize=12,leading=16,textColor=colors.black,spaceBefore=11,spaceAfter=4,keepWithNext=True),
"entry": ParagraphStyle("entry",fontName=BOLD,fontSize=10.5,leading=13,textColor=colors.black,spaceBefore=4,spaceAfter=1,keepWithNext=True),
"body": ParagraphStyle("body",fontName=FONT,fontSize=10,leading=13,textColor=colors.HexColor("#26313c"),spaceAfter=4),
"small": ParagraphStyle("small",fontName=FONT,fontSize=9.5,leading=12,textColor=colors.HexColor("#44515e"),spaceAfter=3),
}
story=[]
styles["bullet"]=ParagraphStyle("bullet",parent=styles["body"],leftIndent=14,bulletIndent=3,spaceAfter=2)
def p(text,kind="body"): story.append(Paragraph(text,styles[kind]))
def heading(text): p(text,"h")
def bullets(items): [story.append(Paragraph(t,styles["bullet"],bulletText="\u2022")) for t in items]
def entry(title,sub=None,items=()):
    block=[Paragraph(title,styles["entry"])]
    if sub: block.append(Paragraph(sub,styles["small"]))
    for t in items: block.append(Paragraph(t,styles["bullet"],bulletText="\u2022"))
    story.append(KeepTogether(block))
def link(url,label): return '<link href="'+escape(url)+'" color="#174f42">'+escape(label)+'</link>'
# Public version: email and links only. No phone number, no street-level addresses.

p("Muhammad Kamran Ashraf","title")
p("MPhil Chemistry Researcher | Scientific Software Developer","subtitle")
p("Islamabad, Pakistan | "+link("mailto:chkamran32b@gmail.com","chkamran32b@gmail.com"),"contact")
p(link("https://kamranashraf.is-a.dev","kamranashraf.is-a.dev")+" | "+link("https://github.com/Kamran5H","github.com/Kamran5H")+" | "+link("https://orcid.org/0009-0003-2997-2954","ORCID 0009-0003-2997-2954")+" | "+link("https://www.linkedin.com/in/kamran-ashraf-762a21363/","linkedin.com/in/kamran-ashraf-762a21363"),"contact")
heading("Profile")
p("MPhil Chemistry student at Quaid-i-Azam University, Islamabad, working on Ce-doped NiCo-MOFs for water splitting under Prof. Dr. Safeer Ahmed, with DFT in Quantum ESPRESSO. BS Chemistry from the School of Chemistry, University of the Punjab, and chemistry teaching at Unique Science Academy, Lahore and The Educators Noor Campus, Okara.")
heading("Education")
entry("MPhil Chemistry | 2025 \u2013 Present","Quaid-i-Azam University, Islamabad",["Research: Ce-doped NiCo-MOFs for water splitting, with DFT (Quantum ESPRESSO). Supervisor: Prof. Dr. Safeer Ahmed."])
entry("BS Chemistry (4 Years) | Session 2020 \u2013 2024","School of Chemistry, University of the Punjab, Lahore",[
 "CGPA 2.97; marks 4855 / 7400 (65.50%). Degree issued 23 Apr 2025; attested by HEC.",
 "Research/Thesis (Chem 400): grade A in both final semesters.",
 "Physical chemistry electives: Colloids, Surface Chemistry, Molecular Spectroscopy, Solution Chemistry, Polymer Chemistry, UV &amp; Raman Spectroscopy, Photochemistry, Nuclear Chemistry.",
 "Semesters I\u2013IV exempted on the basis of the Associate Degree in Science. Medium of instruction: English."])
entry("Associate Degree in Science | 2020 \u2013 2022","Govt. Postgraduate College, Okara (University of the Punjab). 418 / 800, II Div.")
entry("Intermediate (HSSC), Pre-Medical | 2020","BISE Sahiwal; Govt. Associate College, Okara. 960 / 1100, Grade A+.")
entry("Secondary School Certificate, Science | 2017","BISE Sahiwal; Govt. High School, Okara. 917 / 1100, Grade A+.")
heading("Research experience")
entry("MPhil Research | 2025 \u2013 Present","Quaid-i-Azam University. Prof. Dr. Safeer Ahmed",["Ce-doped NiCo-MOFs for water splitting; DFT modelling in Quantum ESPRESSO."])
entry("BS Research Projects | 2023 \u2013 2024","School of Chemistry, University of the Punjab",[
 "Green synthesis of CaO nanoparticles for dye degradation (Dr. Imran Din).",
 "CaO nanoparticles for electrochemical urea sensing (Prof. Dr. Adeel Afzal).",
 "Cu-supported TiO<sub>2</sub> catalysts for methyl orange degradation."])
heading("Teaching experience")
entry("Chemistry Teacher, Matric and Inter | 11 Jan 2024 \u2013 21 Feb 2025","Unique Science Academy, Unique Johar View Campus, Lahore")
entry("Visiting Science Teacher, Secondary Wing | 3 Jan 2019 \u2013 9 Jan 2022","The Educators Noor Campus (a project of the Beaconhouse School System), Okara",["Taught Chemistry, Physics and Mathematics to matric classes; organised and mentored students for Naat and speech competitions."])
entry("Tutoring | 2020 \u2013 2024",None,["Cambridge students (Jun 2023 \u2013 Oct 2024); Beaconhouse students (Aug \u2013 Dec 2024); Oxford Academy (Aug 2020 \u2013 Dec 2022); Sunshine Academy (Jun 2020 \u2013 Dec 2021)."])
heading("Internship")
entry("Internship, CM Internship Programme, PAFDA | 23 Dec 2024 \u2013 5 Jun 2025")
heading("Selected software ("+"github.com/Kamran5H)")
bullets([
 "<b>Articles Downloader:</b> finds scholarly papers across multiple databases, reviews ranked results and exports open-access PDFs with citations (Python, SQLite).",
 "<b>QAU Kalam:</b> a university-focused platform for student conversations, mentorship and campus information, live at "+link("https://www.qaukalam.me","qaukalam.me")+" (FastAPI, PostgreSQL, Azure).",
 "<b>Subah TaskBook:</b> an offline daily planner that carries unfinished tasks forward, with a reflective journal (Electron).",
 "<b>AI-Coding:</b> a local coding agent with streamed responses and human approval before shell commands (Node.js).",
 "<b>ReviewForge:</b> a config-driven pipeline for reproducible academic review drafts; also Research Daybook, an offline lab journal."])
heading("Skills")
p("<b>Laboratory:</b> PalmSens potentiostat, UV\u2013Vis and IR spectroscopy, spectrophotometer, polarimeter, viscometer, microwave synthesis.")
p("<b>Computational:</b> Quantum ESPRESSO (DFT), Python (NumPy, SciPy, pandas), Origin, LaTeX (Overleaf), MS Office.")
p("<b>Software:</b> TypeScript / JavaScript, React / Next.js, FastAPI, Electron, SQLite, PostgreSQL, Git.")
heading("Certificates and workshops")
bullets([
 "AI Workshop: Building with LLMs, From Prompts to Agents, Jobskillshare.org (24 Nov 2026)",
 "Training Workshop: Writing Research Papers / Thesis using LaTeX (4th batch), PASTIC (7\u20138 Oct 2026)",
 "Tajweed-ul-Quran Course, Ramadan 1445 AH, Sheikh Zayed Islamic Centre, University of the Punjab (2024)",
 "One-day Symposium on Nuclear Technology in Pakistan, Pakistan Nuclear Society, PU (18 Oct 2023)"])
heading("Awards and recognition")
bullets([
 "First Position, Naat Competition, Pioneers Festival 2024, Islami Jamiat Talba, Punjab University (2024)",
 "Certificate of Appreciation, 1st National Inter-University Naat Competition, GIU Lahore (27 Sep 2024)",
 "First Position, Kalam-e-Iqbal, Govt. Graduate College for Boys, Tandlianwala (30 Mar 2022)"])
heading("Leadership and service")
bullets([
 "Class representative throughout the BS; Excellent Member of the Naat Society, University of the Punjab.",
 "Re-established the medical box at the PU School of Chemistry; coordinated Sports Mela 2023 (PUSC); Annual Dinner committee (Dec 2024).",
 "Guided MPhil entry-test preparation for QAU; QAU Chemistry tribute function (2025).",
 "Member: LTOD Literary Society (QAU), Pioneer Debating Society and Student Readers Society (PU), University Hub Pakistan (2023\u201324)."])
p("References: available on request. Scans of certificates and academic records are shared on request.","small")

def footer(canvas,doc):
    canvas.saveState()
    canvas.setFont(FONT,8.5)
    canvas.setFillColor(colors.HexColor("#65717b"))
    canvas.drawString(48,30,"Muhammad Kamran Ashraf | Curriculum vitae")
    canvas.drawRightString(letter[0]-48,30,str(doc.page))
    canvas.restoreState()

doc=SimpleDocTemplate(str(ROOT/"public/cv/KAMRAN-ASHRAF-CV.pdf"),pagesize=letter,rightMargin=48,leftMargin=48,topMargin=36,bottomMargin=44,title="Muhammad Kamran Ashraf - Curriculum Vitae",author="Muhammad Kamran Ashraf",subject="Physical chemistry research and scientific software",allowSplitting=1)
doc.build(story,onFirstPage=footer,onLaterPages=footer)
print("Public CV rebuilt.")
