---
target: portfolio pages (Home, About, Projects, Experience, Contact)
total_score: 21
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 3
target_identity: "file:C:\\Users\\Acer\\my-portfolio\\resources\\js\\pages\\portfolio"
timestamp: 2026-11-30T14-14-49Z
slug: resources-js-pages-portfolio
closed: true
---

Method: dual-agent (A: design review · B: detector + browser evidence)

## Design Health Score

| #     | Heuristic                       | Score | Key Issue                                                              |
| ----- | ------------------------------- | ----- | ---------------------------------------------------------------------- |
| 1     | Visibility of System Status     | 2     | Contact success banner vanishes after ~2s, form resets, no role=status |
| 2     | Match System / Real World       | 3     | "2026" stat reads as a date; long intro sentence                       |
| 3     | User Control and Freedom        | 3     | Gallery image opens raw file in new tab unannounced                    |
| 4     | Consistency and Standards       | 2     | CV action has 5 different treatments                                   |
| 5     | Error Prevention                | 2     | Placeholder GitHub/LinkedIn links (your-username)                      |
| 6     | Recognition Rather Than Recall  | 3     | Persistent nav, labelled sections                                      |
| 7     | Flexibility and Efficiency      | n/a   | Read-only 5-page portfolio                                             |
| 8     | Aesthetic and Minimalist Design | 3     | Name x3 / location x3 above fold; HUBDROP empty box                    |
| 9     | Error Recovery                  | 3     | Inline field errors                                                    |
| 10    | Help and Documentation          | n/a   | Nothing complex enough to need help                                    |
| Total |                                 | 21/32 | Acceptable                                                             |

## Design Specificity Verdict

Well built but category-interchangeable "editorial portfolio" default: cream paper, rust accent, condensed serif, mono uppercase kickers, 01/ numbering, hairline grids. Specificity comes only from content. Detector (URL scan, 6 pages): 34 desktop / 38 mobile findings. True a11y: low-contrast 4.0:1 on experience.tsx:40 location span; skipped-heading h1->h3 on /projects; line-length ~90ch experience.tsx:47. Pattern: kicker-above-heading x12 (section-heading.tsx:29, call-to-action.tsx:11), hero-eyebrow-chip x6 (page-header.tsx:17, home.tsx:55; show.tsx back link is a false positive), overused-font Instrument Sans x6, cream-palette x6. Overlay unavailable (no mutable browser).

## Priority Issues

- [P1] CV (primary goal) is the weakest action: grey link in hero, hidden in mobile header, absent from CallToAction/Contact/Projects/case studies. Fix: CV as solid primary, mobile header CV, CV in CallToAction, single CV style. clarify -> layout
- [P1] Placeholder GitHub/LinkedIn links presented as proof. Fix: null in config until real. harden
- [P1] Contact success vanishes, no aria-live. Fix: persistent role=status confirmation panel with CV offer. harden
- [P2] Work section single identity + HUBDROP empty placeholder; no role/award on project rows; "built and shipped" overstates HUBDROP; orphan border on empty dl in show.tsx. clarify -> distill
- [P2] Accessibility: 4.0:1 location text, skipped heading, signal kicker ~4.3:1, 36px tap targets on mobile, half-opacity focus ring. audit -> polish

## Persona Red Flags

Recruiter (20s): name x3, 5-line intro, stats below fold at 900px, CV de-emphasised, leadership invisible above fold. Casey: no mobile header CV, 36px targets. Sam: unannounced contact success, faint focus. Jordan: 3 competing hero CTAs.

## Minor Observations

Figcaption repeats name/location; "Capstone/Research of the Year" repeated 6+; elementary/junior high in Education; Campus Mart stack only PHP; awards as plain-text bullets; straggler in project-card summary; unbalanced timeline headings on mobile.

## Questions to Consider

Why does the darkest button point away from the CV? Build/Lead/Manage as the home spine? HUBDROP as award vs empty project? What element only makes sense for Cyrus?
