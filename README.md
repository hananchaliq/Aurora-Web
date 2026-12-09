# Aurora Web — aurora.naan.my.id

Official promotional, transparent showcase, and download portal for **Aurora Music v1.3.0** (Android, Windows Portable, and iOS via Sideloadly).

## Highlights
- **OLED Liquid Glass + Multi-Depth Parallax Motion UI** (`React 19`, `Tailwind CSS`, `Framer Motion`)
- **Direct Official Downloads**: Android `.apk`, Windows Portable `.exe`, and honest iOS Sideloadly guide with pros, cons & liability disclaimer
- **Hardened Anti-Spam Serverless Endpoints**:
  - `api/feedback.ts`: IP sliding-window rate limiting, honeypot trap, minimum fill-time guard, HMAC-signed human arithmetic check, and strict sanitization (zero raw email in public source)
  - `api/jajan.ts`: Rate-limited server-side WhatsApp chat template redirect (zero raw phone number in public source)
- **Security Headers**: Strict CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `HSTS` in `vercel.json`

## Environment Variables (Vercel)
Configure these in Vercel Project Settings (never commit secrets):
- `CONTACT_EMAIL` — Destination email for verified feedback
- `JAJAN_WA_NUMBER` — Destination WhatsApp number (international digits, e.g. `628...`)
- `FEEDBACK_HMAC_SECRET` — Random 32+ byte secret for signing anti-bot challenges
- `RESEND_API_KEY` *(optional)* — Enable direct server-side email delivery via Resend

## Local Development
```bash
pnpm install
pnpm run dev
pnpm run build
```

## License
Protected by the **Aurora Music Source-Visible Non-Commercial & Anti-Piracy License v1.0** — see [LICENSE](./LICENSE).
