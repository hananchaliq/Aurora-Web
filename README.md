# Aurora Web — aurora.naan.my.id

Official promotional, Cross-OS Listen Together relay, and download portal for **Aurora Music v1.5.0** (Android, Windows Portable, and iOS via Sideloadly).

## Highlights
- **Obsidian Editorial UI + Lightweight Mobile Mode** (`React 19`, `Tailwind CSS`, `Framer Motion` lazy-loaded on desktop only — 0 KB on mobile)
- **Cross-OS Listen Together Relay & Shareable Invites**:
  - `api/listen.ts`: Serverless Listen Together relay (`GET` / `POST` `create`, `sync`, `heartbeat`, `leave`) with NTP `serverNowMs` sync, `crypto.timingSafeEqual` host-token auth, 30s guest TTL, per-IP rate limiting, optional Upstash Redis / Vercel KV durable backing, and zero-config in-memory fallback (2h room TTL, max 500 rooms)
  - `/listen/AUR-XXXX`: Lightweight web invite route (`src/components/ListenInvitePage.tsx`) polling live room state with `aurora-sync://listen?room=AUR-XXXX` deep link, room code copy, and direct v1.5.0 download link
- **Smart Platform Routing & Direct Official Downloads**: Auto-detects Android, Windows, and iPhone/iOS (routing iOS visitors straight to the Sideloadly guide with auto-expanded instructions on mobile)
- **Live GitHub Releases Sync & In-App Update Feed**:
  - `api/releases.ts`: Parallel cached (`s-maxage=300, stale-while-revalidate=600`) release aggregator for `Aurora-Android`, `Aurora-Windows`, and `Aurora-iOS` with safe `v1.5.0` baseline fallbacks and unified `latestVersion` / `totalDownloads` feed for native Aurora apps
- **Hardened Anti-Spam Serverless Endpoints**:
  - `api/feedback.ts`: IP sliding-window rate limiting, honeypot trap, minimum fill-time guard, HMAC-signed human arithmetic check (ephemeral random fallback when env var unset), and strict sanitization (zero raw email in public source)
  - `api/jajan.ts`: Rate-limited server-side WhatsApp chat template redirect (zero raw phone number in public source)
- **Security Headers & CI**: Strict CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `HSTS` in `vercel.json`, and GitHub Actions CI (`.github/workflows/ci.yml`)

## Environment Variables (Vercel)
Configure these in Vercel Project Settings (never commit secrets):
- `CONTACT_EMAIL` — Destination email for verified feedback
- `JAJAN_WA_NUMBER` — Destination WhatsApp number (international digits, e.g. `628...`)
- `FEEDBACK_HMAC_SECRET` — Random 32+ byte secret for signing anti-bot challenges
- `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` *(optional, or `KV_REST_API_URL` & `KV_REST_API_TOKEN`)* — Durable Redis backing for `api/listen.ts` across serverless instances (falls back seamlessly to warm in-memory store when unset)
- `GITHUB_TOKEN` *(optional)* — GitHub PAT / token to raise GitHub Releases API rate limits in `api/releases.ts`
- `RESEND_API_KEY` *(optional)* — Enable direct server-side email delivery via Resend

## Local Development
```bash
pnpm install
pnpm run typecheck
pnpm run dev
pnpm run build
```

## License
Protected by the **Aurora Music Source-Visible Non-Commercial & Anti-Piracy License v1.0** — see [LICENSE](./LICENSE).
