# COA Annual Audit Report PDFs (drop-in)

Drop any of a year's COA PDFs into this folder — **original filenames are
fine**, no renaming needed. The Audited Finances page (`/audited-finances`)
matches files **by year** and automatically picks the best single PDF to link:

1. a combined **Audit Report** (e.g. `Botolan2024_Audit_Report.pdf`), else
2. the **Executive Summary** (e.g. `03-Botolan2022_Executive_Summary.pdf`), else
3. any other substantive part (FS, Notes, Observations).

Front-matter and annexes (Transmittal, Cover, Flyleaves, Table of Contents,
AAPSI, APMT) are ignored, so they won't be linked by mistake.

- Detection happens at build time — no code change, no broken links.
- A year with no usable PDF shows "Report PDF not yet posted"; its figures and
  findings still display.
- **2020 note:** the 2020 report's Executive Summary and Financial Statements
  were issued as Word/Excel, not PDF. To enable the 2020 button, export or save
  one of them (e.g. the Executive Summary) as a PDF into this folder — any
  filename containing `2020` will be picked up.

COA Annual Audit Reports are public documents, so hosting them here is exactly
the kind of concrete transparency this section is for.
