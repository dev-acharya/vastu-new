# Acharya Lavbhushan Vastu Landing Page - PRD

## Original Problem Statement
Build a high-converting Vastu Consultant landing page with:
- Hero section with CTA
- Problem/pain points section
- Authority/credibility block
- Service packages (Residential, Business, Plot Selection)
- How It Works (5-step process)
- Testimonials
- Lead capture form
- FAQ accordion
- Scarcity/urgency block
- Sticky WhatsApp button
- Hindi + English bilingual content
- Mobile-first responsive design

## User Personas
1. **Homeowners** - Facing financial blocks, health issues, family conflicts
2. **Business Owners** - Seeking growth, employee productivity, better revenue
3. **Property Buyers** - Looking for Vastu-compliant plot selection

## Core Requirements
- [x] Mobile-first responsive design
- [x] Hindi + English bilingual content
- [x] Lead capture form (Name, City, Property Type, WhatsApp)
- [x] MongoDB storage for leads
- [x] Sticky WhatsApp button
- [x] FAQ accordion
- [x] Smooth scroll navigation
- [x] Modern/professional aesthetic

## Architecture
- **Frontend**: React 19 + Tailwind CSS + Shadcn UI
- **Backend**: FastAPI + MongoDB
- **Fonts**: Playfair Display (headings) + Manrope (body)
- **Colors**: Slate 900, Amber 600 (accent), Emerald 500 (secondary)

## Implementation Status
**Date: December 2025**

### Completed Features
1. ✅ Hero Section with consultant photo, trust badges, CTAs
2. ✅ Problems Section (6 pain point cards)
3. ✅ Authority Section with stats (15+ years, 20L+ lives, 30K+ consultations)
4. ✅ Services Section (3 service cards - Residential, Business, Plot)
5. ✅ Process Section (5 steps)
6. ✅ Testimonials Section (4 client reviews)
7. ✅ Lead Form Section with form validation
8. ✅ FAQ Accordion (5 questions)
9. ✅ Scarcity Section (limited slots message)
10. ✅ Final CTA Section
11. ✅ Footer with contact info
12. ✅ Sticky WhatsApp button
13. ✅ Backend API: POST /api/leads, GET /api/leads, GET /api/leads/count
14. ✅ Mobile responsive layout
15. ✅ Navigation header with smooth scroll

## API Endpoints
- `POST /api/leads` - Submit lead form
- `GET /api/leads` - List all leads (admin)
- `GET /api/leads/count` - Get lead count

## Prioritized Backlog
### P0 (Critical)
- None remaining

### P1 (High Priority)
- Add actual WhatsApp number (currently placeholder)
- Admin dashboard to view leads

### P2 (Nice to Have)
- Email notifications for new leads
- Google Analytics integration
- A/B testing for CTAs
- Video testimonials
- Live slot counter

## Next Tasks
1. Replace placeholder WhatsApp number with actual number
2. Build simple admin dashboard to view/export leads
3. Add Google Analytics for conversion tracking
4. Consider email notification integration (SendGrid/Resend)
