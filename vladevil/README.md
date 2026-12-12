# VLADEVIL

**Sealed operations intelligence** — JARVIS-style private command deck for a legitimate crypto team.

## What it is
- Local PIN vault (PBKDF2 + AES-GCM, never leaves the browser)
- Transparent multi-leg treasury router
- Opt-in outreach (email + voice) — simulated by default
- Launch / take-profit monitor (alerts + operator-controlled execution)
- Credentials panel — you only paste what you need

## Design
Dark void + crimson / cyan holographic glass. Circular status rings, scan lines, soft neon. Built to feel like a high-end Iron Man HUD.

## Quick Start (zero knowledge)

### 1. Install
```bash
npm install
npm run dev
```
Open http://localhost:3000

### 2. Deploy to Vercel (free)
1. Push this folder to a GitHub repository
2. Go to vercel.com → New Project → Import the repo
3. Add any credentials you want under Environment Variables
4. Click Deploy

That is the entire process.

## Important Security Notes
- PIN and decrypted vault data never leave the browser
- Live email, voice, and on-chain execution stay behind feature flags
- Routing is transparent by design (no privacy-coin mixing)
- Take-profit is alert / confirmation based, not silent auto-drain

## Stack
- Next.js 15
- Tailwind CSS
- Framer Motion
- Web Crypto API (local vault)

---

Built as a private operator tool. Use responsibly.
