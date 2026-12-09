# Project memory

## Product intent & audience

- PWA for Mutah University placement exams (امتحانات المستوى), bilingual Arabic-first RTL with English exam questions shown LTR.
- Core flows: landing page, exam-taking (intro → timed questions → instant results, saved to Supabase), instructions page, and an admin question-management view (add/edit/delete/reorder questions, mark correct answers, create exams).
- Audience: Mutah University students taking placement exams; admin use by platform maintainers.

## Brand personality & voice

- Formal, institutional, trustworthy — a co-branded Bawsala × Mutah University product.
- Arabic UI copy in formal Modern Standard Arabic; creator credit lines appear consistently (header pill + footer) referencing "Made by Zaid Alhassis | DM: 0795703485".

## Visual design & UX direction

- Google Font 'Cairo' throughout; `dir` switches RTL (UI) / LTR (English questions).
- Palette: Deep Maroon #6D0E26 (hover #53091C), soft maroon tint #F9EFF2 for icon squares, gold CTA #F3B700 (hover #DCA500), white page background, #F8F9FA section containers, #E5E7EB card borders.
- Header: co-branded logo area (Mutah badge + Bawsala logo image with text fallback, linking to bawsala-it.com), creator pill, pill-shaped nav links (الرئيسية، امتحانات المستوى، تعليمات الامتحان، إدارة الأسئلة، موقع بوصلة ↗).
- Section headings: centered bold titles flanked by short horizontal maroon lines.
- Permanent footer on all views with the credit/copyright line.
- Landing: rounded white cards on soft shadows; grid of 3 exam cards (Arabic, English, Math) plus "أدوات ومجتمعات" and value-proposition sections.
- Exam UX: intro screen with question count/duration/rules, live countdown (red in final minute, auto-submit at zero), results with percentage/correct/wrong/time, retake option; attempts persisted to database.
- Fully responsive; icons via lucide-react.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react icons, `@/` path alias; Supabase for exam/question storage with RLS enabled (3 exams, 12 questions seeded).
- PWA: manifest, app icon, and service worker with offline caching; registered at app startup.
- English questions rendered LTR within the RTL app rather than flipping the whole layout.

## Open questions & assumptions

- Question management is treated as an open admin view; no authentication/roles are in place yet.
- Exam attempt data is persisted, but no reporting/analytics view exists.
- Remote Bawsala logo URL is a hotlinked Discord CDN asset; a text fallback covers failure, but a locally hosted logo may be needed for reliability.