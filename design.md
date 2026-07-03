# Steele Heights Elementary School — Design System

## Brand
- School: Steele Heights Elementary School
- Tagline: "Architecting Tomorrow's Leaders"
- Est: 2026
- Location: Steele Heights, OH (fictional/Roblox RP)
- Email: steeleheights.resp@gmail.com
- Hours: Mon–Fri · 7:45 AM – 3:15 PM

## Colors
- Navy (primary): `#0A192F`
- Navy 95% opacity: `rgba(10, 25, 47, 0.95)`
- Gold (accent): `#B38B4D`
- Gold Light: `#C9A96E`
- White: `#FFFFFF`
- Slate Air (bg alt): `#F1F5F9`
- Slate: `#64748B`
- Border: `#E2E8F0`
- Muted: `#9ca3af`

## Typography
- Font: Inter (Google Fonts, weights 300–900)
- Display headings: Inter 800–900, uppercase tracking-wide
- Section labels: Inter 700, uppercase tracking-widest, small size, gold color
- Body: Inter 400–500
- Nav: Inter 500, tracking-wide

## Layout
- Max width: 1280px (max-w-7xl), centered, px-6 lg:px-12
- Header: fixed, navy bg, 64px mobile / 80px desktop
- Sections: generous padding (py-20 to py-28)
- Cards: subtle shadow, white bg, hover lift
- Asymmetric hero with large display text

## Components
- Nav: fixed top, navy bg with slight transparency, logo left, links center/right, login buttons right
- Hero: full-viewport dark navy bg, large headline, subtitle, two CTA buttons
- Stat bar: gold-accented numbers with labels
- Section label: small gold uppercase tracking-widest above heading
- Cards: white bg, border, shadow-sm, hover:shadow-md transition
- Buttons: primary = gold bg + navy text; secondary = navy border + navy text
- Footer: navy bg, white text, gold accents, 3 columns

## Pages
- Home `/`: Hero, Stats, Mission/Values, Latest News, Events, Enrollment CTA
- About `/about`: Story, History, Programs, Stats, CTA
- News `/news`: Filterable news by category
- Events `/events`: Calendar + upcoming events list
- Staff `/staff`: Filterable staff directory by department
- Enroll `/enroll`: Enrollment form
- Contact `/contact`: Info + contact form

## Motion
- Fade + translateY on scroll reveal (CSS animation: fadeUp)
- Smooth hover transitions (200ms)
- Header transition on scroll

## Assets
- Logo (header): `/steele-logo.webp` — circular eagle emblem, white text
- Logo (OG): `/steele-logo-original.png`
