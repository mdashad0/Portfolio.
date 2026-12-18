# Md Ashad — Developer Portfolio

Modern, responsive developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features

- Dark & Light theme toggle (defaults to dark mode with electric-blue, violet, and cyan accents)
- Sticky glassmorphic navbar with active section highlighting and mobile drawer
- Animated Hero section with rotating engineering focus, downloadable resume PDF (`/Md_Ashad_Resume.pdf`), and verified social links
- About section with engineering pillars and integrated journey timeline
- Categorized Technical Skills grid with crisp vector icons (zero fake percentages)
- Experience timeline (SaiKet Systems & Open Source Connect)
- Featured Projects showcase with category filtering, live demo/GitHub links, and a dedicated **Concept & Design Stage** architecture modal for the AI-Powered Resume & Job Match Analyzer
- Achievements & Certifications with interactive credential preview modal
- Academic Education card (DPCOE Pune, CGPA 8.23, JEE Main 82.86)
- Validated `/api/contact` endpoint supporting Resend or Formspree delivery with honest `mailto:` fallback when unconfigured

## Customizing Your Profile Photo

Replace `public/images/profile.png` with your own headshot image (keeping the filename `profile.png`, or updating `src/components/HeroSection.tsx`).

## Enabling Server-Side Contact Form Email Delivery

Copy `.env.example` to `.env.local` (or add the variables in your Vercel Project Settings):

```env
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=asadanwarr0@gmail.com
```

## Local Development

```bash
npm install
npm run dev
```
