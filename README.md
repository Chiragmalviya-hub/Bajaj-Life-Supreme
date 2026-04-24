# Bajaj Life Supreme — ULIP Landing Page

Production-ready Next.js 14 + Tailwind + React landing page for **Bajaj Life Supreme** (UIN 116L211V02).

## 📁 Files

| File | Purpose |
|------|---------|
| `BajajLifeSupreme.jsx` | The full landing page component. Drop into `app/components/`. |
| `page.jsx` | Next.js App Router page with SEO `metadata` export. Drop into `app/` (or `app/bajaj-life-supreme/`). |

## 🚀 Quick start (Next.js 14 App Router)

```bash
npx create-next-app@latest supreme-site --typescript=false --tailwind --app --eslint
cd supreme-site
npm install lucide-react
```

Then:

```
app/
├── page.jsx                     ← copy from /outputs/page.jsx
└── components/
    └── BajajLifeSupreme.jsx     ← copy from /outputs/BajajLifeSupreme.jsx
```

Run:

```bash
npm run dev
```

## 🎨 Design system

- **Primary:** `#0B5CAB` → `#1E73BE` (Bajaj blue gradient)
- **CTA:** `#F97316` (orange, used sparingly)
- **Background:** White-dominant with `#F8FAFC` soft sections
- **Fonts:** Fraunces (display serif) + Manrope (body sans) — loaded via Google Fonts import inside component
- **Shadows:** soft `rgba(11,92,171, 0.06–0.12)` — brand-tinted
- **Radii:** `rounded-2xl` / `rounded-3xl` — premium, not playful

## 🧭 Page structure

1. **Regulatory strip** — mandatory IRDAI disclaimer bar
2. **Header** — logo, nav, language switcher (7 languages), CTA
3. **Hero** — headline, subtext, ₹33/day hook, sample illustration card (Pawan, 40)
4. **Why this plan** — 5 feature cards (ROMC, 7% Booster, Loyalty, Market-linked, Whole Life)
5. **How it works** — 4-step flow
6. **Who should buy** — 3 personas
7. **Benefits** — 4 benefit cards
8. **Comparison** — ULIP vs Mutual Fund vs Term Insurance table
9. **Ask AI** — interactive chat with suggested questions and simulated responses
10. **FAQ** — 12 AEO-optimized Q&As
11. **CTA** — full-bleed gradient section
12. **Footer** — legal disclosures, ULIP risk disclaimer, 5-year lock-in notice

## 🌐 Languages supported

English, हिन्दी (Hindi), मराठी (Marathi), தமிழ் (Tamil), తెలుగు (Telugu), ಕನ್ನಡ (Kannada), മലയാളം (Malayalam).

The switcher updates hero headline, subtext, CTAs, and nav labels. **To extend translations** to the rest of the page (Why / How / FAQ), add keys to the `I18N` object in `BajajLifeSupreme.jsx` and replace hard-coded strings inside the respective sections.

## 🔍 SEO (GEO + AEO)

### Keywords targeted
- best ULIP plan India
- ULIP with return of charges
- ULIP vs mutual funds
- ULIP 2026, ROMC, Guaranteed Wealth Booster

### Schema.org JSON-LD (injected inline)
- **Product** — name, description, brand, identifier (UIN)
- **FinancialProduct** — fees, interest rate, provider
- **FAQPage** — all 12 FAQs mapped to `Question` / `Answer` entities

### AEO optimizations
- FAQ answers are **direct, self-contained, and 2–4 sentence max** — the exact format LLMs and AI Overviews prefer
- Heading hierarchy is semantic (`h1` → `h2` → `h3` only — no skipped levels)
- Key terms (ROMC, Wealth Booster, Loyalty Additions) appear in headings, body, and schema together

### GEO optimizations
- `geo.region = IN` meta tag
- `alternates.languages` mapped for all 7 Indian languages
- Currency shown as ₹ (INR), phone numbers in Indian format
- Schema `audience` specifies Indian individual investors

## 🤖 Ask AI

The chat box uses a **deterministic keyword matcher** (`simulateAnswer` in `BajajLifeSupreme.jsx`) that returns brochure-sourced answers. To plug in a real LLM later:

```js
// Replace the simulateAnswer call with:
const res = await fetch('/api/chat', {
  method: 'POST',
  body: JSON.stringify({ question: q, context: 'bajaj-life-supreme' }),
});
const { answer } = await res.json();
```

Keep the context window limited to brochure content to avoid hallucinations.

## ⚠️ Mandatory disclosures included

✅ IRDAI ULIP risk disclaimer (header strip + footer)
✅ 5-year lock-in notice (header strip + FAQ + footer)
✅ "BEWARE OF SPURIOUS PHONE CALLS" (footer)
✅ Tax benefit caveat ("subject to prevailing Income-Tax Act")
✅ "Investment risk borne by policyholder" (header strip + illustration card + footer)
✅ UIN 116L211V02 (header, footer, schema)

## 📊 Performance notes

- **No localStorage / sessionStorage** — all state in React
- **Fonts** loaded via `@import` in `<style>` tag (consider switching to `next/font` for production)
- **lucide-react** icons are tree-shaken automatically
- **No client-heavy libraries** — the component ships as one client component

## 🔄 To productionize

1. Replace `app/components/` import path if using Pages Router
2. Migrate font loading from `@import` → `next/font/google` for zero-layout-shift
3. Replace hero illustration with your own benefit-illustration data
4. Hook the "Get free illustration" CTA to your lead form / CRM webhook
5. Wire the Ask AI input to a real LLM endpoint with brochure RAG
6. Add `/og/bajaj-life-supreme.jpg` (1200×630) for Open Graph preview
7. Configure `metadataBase` URL to your actual domain
8. Add Google Analytics / GTM in `app/layout.jsx`

## 📜 Disclaimer

This is a landing page template sourced from the official Bajaj Life Supreme brochure. All product facts (ROMC, 7% Wealth Booster, Loyalty Additions, 9 variants, fund list, charges) are drawn directly from the public brochure. For contractual accuracy, always refer to the actual policy document at [bajajlifeinsurance.com](https://www.bajajlifeinsurance.com).
