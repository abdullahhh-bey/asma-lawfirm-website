# Asma Law Associates

Premium Next.js website for Asma Law Associates.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

This site is a Next.js app. It can be deployed on Vercel with the default settings. No separate database or backend server is required.

The consultation form posts to `/api/consultation`. That route emails `asma@asmalawyersinpakistan.com`. Optional Resend keys can be added from `.env.example`.

## Notes

- Website images live in `public/images`.
- The consultation form sends by email. WhatsApp remains available as a direct contact option.
