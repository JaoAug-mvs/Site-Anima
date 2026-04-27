# AnimaSoftwares — Marketing Site PRD

## Original Problem Statement
Build a modern, visually striking high-converting website for AnimaSoftwares — a 3D Software Development Company in Belo Horizonte, Brazil. Single-page landing in **English**. Dark theme, orange + green accents, futuristic/tech feel, smooth animations.

## User Choices (confirmed)
- Language: English
- Contact form: save to MongoDB + console log (no email service)
- No portfolio section
- No location/map section

## Architecture
- **Backend**: FastAPI (`/api` prefix), MongoDB via Motor, Pydantic v2 models. Endpoints: `GET /api/`, `POST /api/contact`, `GET /api/contact`, status check (regression).
- **Frontend**: React 19 + Tailwind + shadcn/ui (Input/Textarea/Label/Sonner) + framer-motion + lucide-react.
- **Fonts**: Unbounded (headings) + Outfit (body) — loaded via Google Fonts.
- **Theme**: Dark (#0A0A0A) bg, primary orange (#FF6B00), secondary green (#00FF66), gradient accent.

## Implemented (Dec 2025)
- Sticky glassmorphism navbar with mobile menu
- Hero with animated background image, gradient text headline, two CTAs, stats strip
- About section (mission/vision cards + studio image)
- Services bento grid (5 services with lucide icons)
- Differentials (4 reasons with grid borders)
- Reviews (4.8★ / 50+ rating card + 3 testimonials)
- Contact section (phone/WhatsApp/Instagram cards + form posting to `/api/contact`)
- Footer (logo, address, social, copyright, navigation)
- SEO meta (title, description, keywords, OG)
- Tested: backend 100% (7/7 pytest), frontend 100% (30/30 UI checks)

## Backlog (not implemented)
- P1: Project portfolio gallery
- P1: Map/location section
- P2: Lead notifications via email (Resend / SendGrid)
- P2: Multi-language toggle (PT/EN)
- P2: Admin dashboard to view contact submissions
- P2: Cookie consent / analytics
