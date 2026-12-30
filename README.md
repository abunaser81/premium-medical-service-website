# MediCare Premium — Medical Service Website

Premium full-stack medical service website built for portfolio by **Abu Bin Naser**.

- **Live:** https://premium-medical-service-website.vercel.app
- **Portfolio:** https://ab-naser.vercel.app
- **Admin login:** `/login`
- **Demo admin:** `admin@medicare.example` / `Admin@12345` (change in production)

## Features
- Premium responsive frontend: hero, stats, searchable services, doctors, health packages, testimonials
- Online appointment booking form
- MongoDB backend API (Next.js route handlers + official MongoDB driver)
- Admin login with signed httpOnly cookie session
- Admin dashboard: stats, search, confirm / complete / cancel, delete appointments
- Health check API: `/api/health`
- Separate CSS files (no inline stylesheet): `styles/globals.css`, `styles/home.css`, `styles/dashboard.css`

## Tech stack
Next.js 14 · React 18 · MongoDB Atlas · Vercel

## Structure
```
app/page.js                 Home / booking frontend
app/login/page.js           Admin login
app/admin/page.js           Admin dashboard
app/api/appointments        Booking API
app/api/auth/login          Login / logout API
app/api/admin/appointments  Protected admin API
app/api/health              Health + MongoDB ping
lib/db.js                   MongoDB connection & queries
lib/auth.js                 Signed admin session
lib/data.js                 Services, doctors, packages
styles/*.css                Separate CSS files
```

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment variables
See `.env.example`: `MONGODB_URI`, `MONGODB_DB`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET`.

> If `MONGODB_URI` is not set, the app uses an in-memory demo store so the portfolio demo still works. Set it to use MongoDB Atlas in production.
