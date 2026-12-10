# Information architecture

## Routes

- `/` — single-page portfolio: hero summary, AI engineering focus, flagship AI systems, supporting ML projects, AI stack, experience, education, certifications, at-a-glance facts, resume, and contact.
- `/projects/[slug]` — detail page for each project, using the centralized project catalogue (including canonicalized alias routes such as `/projects/rag-chatbot`).

## UI composition

The home page composes reusable primitives:

`ProjectGrid` → `ProjectCard` → `ProjectVisual` + `ProjectScreenshotPreview` / `ProjectScreenshotTeaser` + `TechStack` + `ProjectLinks`

The detail route composes:

`ProjectHero` + `ProjectScreenshotShowcase` + `ProjectVisual` + `ProjectLinks` + `CaseStudy` sections

## Content boundaries

Components only render data. `data/` modules hold all content, site metadata, profile facts, resource URLs, and availability flags:

- `data/profile.ts` — production URL, SEO metadata defaults, identity, availability, target roles, and academic summary.
- `data/projects.ts` — project catalogue, architecture nodes, metrics, visual configuration, screenshots, and alias map.
- `data/experience.ts` — internship experience and university education.
- `data/skills.ts` — categorized AI/ML skills and core languages/tools.
- `data/certifications.ts` — verified certifications, previews, PDFs, and credential URLs.
- `data/social.ts` — public contact email, social links, and `resumeUrl`.

Missing resources are `null`; link controls are never rendered in that case.
