# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A mixed audience with no single primary visitor, all evaluating Cyrus Client B. Remolano as a person to work with:

- Recruiters and hiring managers at tech companies hiring interns or junior developers. They skim quickly and check credibility.
- Freelance clients: small businesses or organisations that might pay for a website or system.
- Academic and competition panels: judges, scholarship committees, research congress and hackathon organisers.

Every visitor arrives cold, usually from a link on a CV, application, or message, and decides within seconds whether to keep reading.

## Product Purpose

A personal portfolio site for a 4th year BS Information Technology student at Mandaue City College. Its job is to turn a visit into a downloaded CV: the CV (`public/files/cv.pdf`) is the primary conversion. Contacting him (email or the contact form) and exploring projects are secondary actions that support that decision.

## Positioning

Positioned equally as three things at once, with none subordinate:

1. A full-stack web developer who builds and ships (PHP, Laravel, React, Inertia).
2. A developer who leads: Project Manager of an award-winning capstone and pitch lead of a winning hackathon product.
3. A project/product manager and student leader (MCC Supreme Student Council Senator).

The differentiator a neighbouring student portfolio cannot truthfully copy is the combination, backed by specific recognition: Capstone/Research of the Year 2026, 1st Placer at the Core Cebu Hackathon 2026, and student government leadership.

## Operating Context

- Built with Laravel, Inertia v3 and React; content lives in `config/portfolio.php` (profile, bio, highlights, capabilities, facts) and the database via `database/seeders/PortfolioSeeder.php` (projects, skills, experience, education, trainings).
- Pages: Home, About, Projects (index and per-project case study with screenshot gallery), Experience, Contact.
- Contact form messages are stored and emailed; the CV is a static PDF download.
- Located in Mandaue City, Cebu, Philippines.

## Capabilities and Constraints

- Work Experience (Concentrix) and References from the CV are intentionally excluded from the site.
- Phone number and street address are intentionally excluded from the public site.
- Skill proficiency is not quantified; no percentages or ratings, because none are evidenced.

## Evidence on Hand

- Portrait: `public/images/avatar.jpg` (formal 3:4 headshot).
- CV: `public/files/cv.pdf`.
- Profiles: GitHub https://github.com/ohluke-git, LinkedIn https://www.linkedin.com/in/cyrus-client-remolano-34266a170/.
- MCC Campus Mart: 9 real app screenshots in `public/images/projects/campusmart/`, live site https://campusmart.freepage.cc.
- Recognition: Capstone/Research of the Year Award (MCC School of Technology IT Department, November 8, 2026); Best Abstract Paper and 1st Placer, Podium Presentation (3rd MCC Multidisciplinary Research Congress 2026); 1st Placer, Core Cebu Hackathon 2026 with HUBDROP.
- Leadership: MCC-SSC Senator and Chair, Committee on Gender & Development (2026–2027); Chief Executive Secretary (2024–2026), coordinated insurance records for 2,185 students.
- QA: structured test plans covering 70+ test cases across 14 modules.
- Trainings: GFG TESDA Cyber Threat Monitoring and Analysis Level I; MCC-SSC Leadership Training Boot Camp; CORE Talent Accelerator (PhilDev Foundation & Wells Fargo) with three certificates.

Absent, and must not be fabricated: testimonials, HUBDROP screenshots, HUBDROP tech stack, client work, employment metrics, skill ratings.

## Product Principles

1. The CV download is the goal; every page should make it obvious and one step away without nagging.
2. Proof over adjectives: every claim on the site points to a real award, number, project, or role.
3. Three identities, one person: developer, team lead and manager are presented together, never as competing personas.
4. Fast to scan for a cold visitor, rewarding for a careful one: key credentials visible in seconds, depth available on demand.
5. Honest gaps: missing evidence stays missing rather than being filled with placeholder claims.
