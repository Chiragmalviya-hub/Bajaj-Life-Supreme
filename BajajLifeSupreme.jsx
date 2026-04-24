import React, { useState, useEffect, useRef } from 'react';
import {
  Shield, TrendingUp, Gift, Coins, Heart, ArrowRight, Check, X,
  ChevronDown, Sparkles, Globe, Send, Bot, Menu, PhoneCall,
  FileText, Users, Calculator, Lock, Award, Zap, ChevronRight,
  Briefcase, GraduationCap, Home as HomeIcon, Baby, Target, Clock
} from 'lucide-react';

// ============================================================
// Bajaj Life Supreme — ULIP Landing Page
// Production-ready React/Next.js component. Tailwind + lucide-react.
// To use in Next.js: place in app/page.jsx or pages/index.jsx.
// JSON-LD schema is injected inline via a <script> tag.
// ============================================================

const BRAND = {
  primary: '#0B5CAB',
  primaryDeep: '#073C7A',
  primaryLight: '#1E73BE',
  primaryTint: '#EAF2FB',
  cta: '#F97316',
  ctaDeep: '#EA580C',
  ink: '#0F172A',
  body: '#475569',
  line: '#E2E8F0',
  bg: '#FFFFFF',
  soft: '#F8FAFC',
};

// ---------------- i18n ----------------
const I18N = {
  en: {
    locale: 'English',
    nav: { why: 'Why this plan', how: 'How it works', benefits: 'Benefits', compare: 'Compare', ask: 'Ask AI', faq: 'FAQ' },
    heroKicker: 'Bajaj Life Supreme · ULIP',
    heroHead1: 'Build a legacy.',
    heroHead2: 'Grow your wealth.',
    heroSub: 'A Unit-Linked Non-Participating Individual Life Savings Insurance Plan that blends market-linked growth with lifelong protection — across 9 variants tuned to every life goal.',
    startFrom: 'Start from',
    perDay: '/day',
    ctaPrimary: 'Get free illustration',
    ctaSecondary: 'Ask AI anything',
    trustSmall: 'Regulated by IRDAI · UIN 116L211V02',
    why: 'Why Bajaj Life Supreme',
    whySub: 'Five reasons this is the one-stop ULIP that actually does the work.',
  },
  hi: {
    locale: 'हिन्दी',
    nav: { why: 'क्यों चुनें', how: 'कैसे काम करता है', benefits: 'लाभ', compare: 'तुलना', ask: 'AI से पूछें', faq: 'प्रश्न' },
    heroKicker: 'बजाज लाइफ सुप्रीम · यूलिप',
    heroHead1: 'विरासत बनाइए,',
    heroHead2: 'संपत्ति बढ़ाइए।',
    heroSub: 'एक यूनिट-लिंक्ड जीवन बीमा योजना जो बाज़ार से जुड़ा निवेश और आजीवन सुरक्षा — दोनों एक साथ देती है। 9 वेरिएंट, हर लक्ष्य के लिए।',
    startFrom: 'शुरू करें मात्र',
    perDay: '/दिन',
    ctaPrimary: 'निःशुल्क उदाहरण देखें',
    ctaSecondary: 'AI से पूछें',
    trustSmall: 'IRDAI द्वारा विनियमित · UIN 116L211V02',
    why: 'बजाज लाइफ सुप्रीम क्यों',
    whySub: 'पाँच वजहें — यह वन-स्टॉप यूलिप क्यों असरदार है।',
  },
  mr: {
    locale: 'मराठी',
    nav: { why: 'का निवडावे', how: 'कसे चालते', benefits: 'फायदे', compare: 'तुलना', ask: 'AI ला विचारा', faq: 'प्रश्न' },
    heroKicker: 'बजाज लाइफ सुप्रीम · यूलिप',
    heroHead1: 'वारसा घडवा,',
    heroHead2: 'संपत्ती वाढवा.',
    heroSub: 'एक युनिट-लिंक्ड जीवन विमा योजना — बाजाराशी जोडलेला परतावा आणि आयुष्यभराची सुरक्षा, एकत्र. प्रत्येक ध्येयासाठी 9 व्हेरिएंट्स.',
    startFrom: 'सुरुवात फक्त',
    perDay: '/दिवस',
    ctaPrimary: 'मोफत उदाहरण घ्या',
    ctaSecondary: 'AI ला विचारा',
    trustSmall: 'IRDAI द्वारे नियंत्रित · UIN 116L211V02',
    why: 'बजाज लाइफ सुप्रीम का',
    whySub: 'पाच कारणे — हा वन-स्टॉप यूलिप खरोखर का काम करतो.',
  },
  ta: {
    locale: 'தமிழ்',
    nav: { why: 'ஏன் தேர்வு', how: 'எவ்வாறு', benefits: 'நலன்கள்', compare: 'ஒப்பீடு', ask: 'AI கேள்', faq: 'கேள்விகள்' },
    heroKicker: 'பஜாஜ் லைஃப் சுப்ரீம் · யூலிப்',
    heroHead1: 'மரபை உருவாக்குங்கள்.',
    heroHead2: 'செல்வத்தை வளர்க்கவும்.',
    heroSub: 'சந்தை சார்ந்த வளர்ச்சியும் வாழ்நாள் பாதுகாப்பும் இணைந்த யூனிட்-இணைக்கப்பட்ட காப்பீட்டுத் திட்டம். 9 வகைகள், ஒவ்வொரு லட்சியத்திற்கும்.',
    startFrom: 'தொடங்குங்கள்',
    perDay: '/நாள்',
    ctaPrimary: 'இலவச விளக்கப்படம்',
    ctaSecondary: 'AI-ஐ கேளுங்கள்',
    trustSmall: 'IRDAI ஒழுங்குபடுத்தப்பட்டது · UIN 116L211V02',
    why: 'ஏன் பஜாஜ் லைஃப் சுப்ரீம்',
    whySub: 'ஐந்து காரணங்கள் — இந்த ஒரே-நிறுத்த யூலிப் ஏன் வேலை செய்கிறது.',
  },
  te: {
    locale: 'తెలుగు',
    nav: { why: 'ఎందుకు', how: 'ఎలా పనిచేస్తుంది', benefits: 'ప్రయోజనాలు', compare: 'పోలిక', ask: 'AI అడగండి', faq: 'ప్రశ్నలు' },
    heroKicker: 'బజాజ్ లైఫ్ సుప్రీం · యూలిప్',
    heroHead1: 'వారసత్వాన్ని నిర్మించండి.',
    heroHead2: 'సంపదను పెంచండి.',
    heroSub: 'మార్కెట్-ఆధారిత వృద్ధి మరియు జీవితకాల రక్షణను కలిపే యూనిట్-లింక్డ్ బీమా పథకం. ప్రతి లక్ష్యానికి 9 వేరియంట్లు.',
    startFrom: 'ప్రారంభం',
    perDay: '/రోజు',
    ctaPrimary: 'ఉచిత ఇల్లస్ట్రేషన్',
    ctaSecondary: 'AIని అడగండి',
    trustSmall: 'IRDAI నియంత్రిత · UIN 116L211V02',
    why: 'బజాజ్ లైఫ్ సుప్రీం ఎందుకు',
    whySub: 'ఈ వన్-స్టాప్ యూలిప్ ఎందుకు పనిచేస్తుంది — ఐదు కారణాలు.',
  },
  kn: {
    locale: 'ಕನ್ನಡ',
    nav: { why: 'ಏಕೆ ಆರಿಸಿ', how: 'ಹೇಗೆ ಕೆಲಸ', benefits: 'ಲಾಭಗಳು', compare: 'ಹೋಲಿಕೆ', ask: 'AI ಕೇಳಿ', faq: 'ಪ್ರಶ್ನೆಗಳು' },
    heroKicker: 'ಬಜಾಜ್ ಲೈಫ್ ಸುಪ್ರೀಮ್ · ಯೂಲಿಪ್',
    heroHead1: 'ಪರಂಪರೆಯನ್ನು ಕಟ್ಟಿ.',
    heroHead2: 'ಸಂಪತ್ತನ್ನು ಬೆಳೆಸಿ.',
    heroSub: 'ಮಾರುಕಟ್ಟೆ-ಆಧಾರಿತ ಬೆಳವಣಿಗೆ ಮತ್ತು ಜೀವಿತಾವಧಿ ರಕ್ಷಣೆಯನ್ನು ಒಗ್ಗೂಡಿಸುವ ಯೂನಿಟ್-ಲಿಂಕ್ಡ್ ಜೀವ ವಿಮಾ ಯೋಜನೆ. ಪ್ರತಿ ಗುರಿಗೂ 9 ವೇರಿಯಂಟ್‌ಗಳು.',
    startFrom: 'ಪ್ರಾರಂಭ',
    perDay: '/ದಿನ',
    ctaPrimary: 'ಉಚಿತ ಉದಾಹರಣೆ',
    ctaSecondary: 'AI ಕೇಳಿ',
    trustSmall: 'IRDAI ನಿಯಂತ್ರಿತ · UIN 116L211V02',
    why: 'ಬಜಾಜ್ ಲೈಫ್ ಸುಪ್ರೀಮ್ ಏಕೆ',
    whySub: 'ಈ ವನ್-ಸ್ಟಾಪ್ ಯೂಲಿಪ್ ಏಕೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ — ಐದು ಕಾರಣಗಳು.',
  },
  ml: {
    locale: 'മലയാളം',
    nav: { why: 'എന്തിന്', how: 'എങ്ങനെ', benefits: 'നേട്ടങ്ങൾ', compare: 'താരതമ്യം', ask: 'AI ചോദിക്കൂ', faq: 'ചോദ്യങ്ങൾ' },
    heroKicker: 'ബജാജ് ലൈഫ് സുപ്രീം · യൂലിപ്',
    heroHead1: 'പൈതൃകം പണിയൂ.',
    heroHead2: 'സമ്പത്ത് വളർത്തൂ.',
    heroSub: 'വിപണി-അധിഷ്ഠിത വളർച്ചയും ജീവിതകാല സുരക്ഷയും സംയോജിപ്പിക്കുന്ന യൂണിറ്റ്-ലിങ്ക്ഡ് ഇൻഷുറൻസ് പ്ലാൻ. ഓരോ ലക്ഷ്യത്തിനും 9 വേരിയന്റുകൾ.',
    startFrom: 'ആരംഭം',
    perDay: '/ദിവസം',
    ctaPrimary: 'സൗജന്യ ഇല്ലസ്ട്രേഷൻ',
    ctaSecondary: 'AI-യോട് ചോദിക്കൂ',
    trustSmall: 'IRDAI നിയന്ത്രിതം · UIN 116L211V02',
    why: 'എന്തുകൊണ്ട് ബജാജ് ലൈഫ് സുപ്രീം',
    whySub: 'ഈ വൺ-സ്റ്റോപ്പ് യൂലിപ് എന്തുകൊണ്ട് പ്രവർത്തിക്കുന്നു — അഞ്ചു കാരണങ്ങൾ.',
  },
};

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'mr', label: 'मराठी' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'മലയാളം' },
];

// ---------------- Content ----------------
const WHY_ITEMS = [
  {
    icon: Coins,
    title: 'Return of Mortality Charges',
    body: 'Every rupee paid for your life cover is credited back to your fund — 100% of mortality charges returned at the 15th policy year, every 5 years after that, and finally at maturity.',
    tag: 'ROMC',
  },
  {
    icon: Gift,
    title: 'Guaranteed Wealth Booster',
    body: 'Premium allocation charges deducted during the term are accumulated at a guaranteed 7% p.a. (compounded) and added back to your fund at the end of year 15 — effectively zero allocation charge.',
    tag: '7% p.a.',
  },
  {
    icon: Award,
    title: 'Loyalty Additions',
    body: 'From the end of the 16th policy year onwards, 0.25% of your trailing 3-year average fund value is added as extra units — every single year until maturity.',
    tag: 'Yearly',
  },
  {
    icon: TrendingUp,
    title: 'Market-linked growth',
    body: 'Choose from 28+ funds across equity, debt, index, and hybrid categories. Switch between funds unlimited times at no extra cost as your life stage or market view evolves.',
    tag: '28+ funds',
  },
  {
    icon: Heart,
    title: 'Whole-life protection',
    body: 'Cover from age 0 to lifelong, with a Death Benefit guaranteed to be the highest of Sum Assured, Fund Value, or 105% of total premiums paid.',
    tag: 'Whole Life',
  },
];

const HOW_STEPS = [
  { n: '01', title: 'Pick your policy term', body: 'Choose 15, 20, 25, 30, 40 years — or Whole Life. Tailor protection around your goal horizon.' },
  { n: '02', title: 'Choose how long you pay', body: 'Pay as a single premium, or across a Premium Payment Term from 5 years up to 75 minus your age.' },
  { n: '03', title: 'Select your funds', body: 'Pick funds yourself, or lean on one of 5 portfolio strategies — Wheel of Life, Trigger-Based, Capital Preservation, Auto Transfer, or Investor Selectable.' },
  { n: '04', title: 'Grow, protect, withdraw', body: 'Watch your fund compound. Use Systematic Partial Withdrawal after year 5 for liquidity. Keep your family protected throughout.' },
];

const PERSONAS = [
  {
    icon: Baby,
    title: "New parents planning a child's education",
    body: 'A 15–25 year horizon maps cleanly onto school, college, and overseas-study milestones — with a guaranteed fund booster at year 15 and rising loyalty additions.',
    who: 'Ages 28–40 · Child 0–5',
  },
  {
    icon: Briefcase,
    title: 'Professionals building retirement wealth',
    body: 'Limited-pay structure (pay for 10, grow for life) plus Whole Life cover means your corpus keeps compounding well past your working years.',
    who: 'Ages 35–50 · Salaried or business',
  },
  {
    icon: Target,
    title: 'HNIs creating an inter-generational legacy',
    body: 'Whole-Life term, tax-efficient structure under prevailing Sec 10(10D), and the ability to nominate across generations makes this a legacy vehicle, not just an investment.',
    who: 'Ages 40–65 · Estate planning',
  },
];

const BENEFITS = [
  {
    icon: Award,
    title: 'Maturity benefit',
    body: 'Full fund value is paid out on maturity if the life assured is alive — lump-sum, or spread across up to 5 years via the Settlement Option.',
  },
  {
    icon: Shield,
    title: 'Death benefit',
    body: 'Higher of Prevailing Sum Assured, Fund Value, or 105% of Total Premiums Paid — paid to your nominee.',
  },
  {
    icon: Zap,
    title: 'Liquidity after year 5',
    body: 'Partial withdrawals (one-off or systematic) are allowed after the 5-year lock-in, subject to the plan limits.',
  },
  {
    icon: Sparkles,
    title: 'Fund boosters',
    body: 'Guaranteed Wealth Booster + ROMC + Loyalty Additions compound into your corpus at fixed milestones — all three stack.',
  },
];

const COMPARISON = {
  cols: ['Bajaj Life Supreme (ULIP)', 'Plain Mutual Fund', 'Term Insurance'],
  rows: [
    { label: 'Market-linked returns', vals: [true, true, false] },
    { label: 'Life cover included', vals: [true, false, true] },
    { label: 'Mortality charges returned (ROMC)', vals: [true, false, false] },
    { label: 'Guaranteed fund booster', vals: [true, false, false] },
    { label: 'Loyalty additions', vals: [true, false, false] },
    { label: 'Tax benefits on premium (old regime)', vals: [true, false, true] },
    { label: 'Switch funds without exit load', vals: [true, false, false] },
    { label: 'Whole-life cover option', vals: [true, false, 'Limited'] },
    { label: '5-year lock-in', vals: ['Yes (regulatory)', 'No / ELSS 3yr', 'N/A'] },
  ],
};

const FAQS = [
  {
    q: 'What is Bajaj Life Supreme?',
    a: 'Bajaj Life Supreme is a Unit-Linked Non-Participating Individual Life Savings Insurance Plan (ULIP) from Bajaj Life Insurance Limited. It combines market-linked investment returns with a life insurance cover, and is available in 9 variants — Advantage, Builder, Classic, Diamond, Elite, Fortune, Gold, Horizon, Inspire. UIN: 116L211V02.',
  },
  {
    q: 'Is Bajaj Life Supreme the best ULIP plan in India?',
    a: '"Best" depends on your goal, horizon, and risk appetite. Bajaj Life Supreme is competitive on three fronts most ULIPs are not: (1) 100% Return of Mortality Charges at year 15 and every 5 years thereafter, (2) a guaranteed 7% wealth booster that refunds premium-allocation drag, and (3) 0.25% annual loyalty additions from year 16. Always compare the benefit illustration against your specific age and premium before concluding.',
  },
  {
    q: 'How is a ULIP different from a mutual fund?',
    a: 'A mutual fund is pure investment. A ULIP is investment + life cover in one contract, with a regulated 5-year lock-in. ULIPs also typically offer tax benefits under Section 80C and maturity exemption under Section 10(10D) subject to prevailing limits — mutual funds do not (except ELSS for 80C). Bajaj Life Supreme additionally returns your mortality charges and adds a guaranteed wealth booster, which mutual funds cannot structurally offer.',
  },
  {
    q: 'What is the 5-year lock-in?',
    a: 'As per IRDAI regulation, all ULIPs in India have a mandatory 5-year lock-in from policy commencement. During these 5 years, you cannot surrender or partially withdraw your funds. After year 5, partial withdrawals and systematic partial withdrawals are permitted as per the plan rules.',
  },
  {
    q: 'What is Return of Mortality Charges (ROMC)?',
    a: '100% of the mortality charges deducted during the policy are credited back to your fund value — at the end of year 15 (all charges up to that point), at every 5th year thereafter (charges of the preceding 5 years), and at maturity (any remaining). ROMC does not apply on extra mortality charges, GST/cess, Top-Up premiums, or if the policy is surrendered, discontinued, or paid-up.',
  },
  {
    q: 'What is the Guaranteed Wealth Booster?',
    a: 'Premium allocation charges deducted during the policy term are accumulated at a guaranteed 7% per year (compounded annually) and added to your fund value at the end of the 15th policy year. This is why the plan is described as having an effectively zero premium allocation charge — the charges are returned with growth.',
  },
  {
    q: 'What are the minimum and maximum entry ages?',
    a: 'Minimum entry age: 0 years (risk cover commences immediately; policy vests on the minor at age 18). Maximum entry age: 65 years for Regular/Limited Pay, and 70 years for Single Pay.',
  },
  {
    q: 'What is the minimum premium?',
    a: 'Annual: ₹12,000. Half-yearly: ₹6,000. Quarterly: ₹4,000. Monthly: ₹1,000. Single Pay: ₹20,000. Top-up premium minimum is ₹5,000. No upper limit, subject to the Board Approved Underwriting Policy.',
  },
  {
    q: 'What happens if I stop paying premiums?',
    a: 'If you stop during the first 5 policy years, the policy converts to a Discontinued Life Policy — risk cover and additions stop, fund value (minus discontinuance charge) moves to the Discontinued Life Policy Fund, and the balance is paid to you at the end of year 5 or at revival. If you stop after year 5, the policy becomes Paid-Up with a reduced Sum Assured. You can revive within 3 years of the first unpaid premium.',
  },
  {
    q: 'Are the returns guaranteed?',
    a: 'No. Unit-linked returns are market-linked and subject to capital-market risk — the NAV can go up or down. The Guaranteed Wealth Booster (7% on allocation charges) and the Guaranteed Death Benefit (105% of premiums paid) are the only guaranteed elements. All investment risk is borne by the policyholder.',
  },
  {
    q: 'What tax benefits are available?',
    a: 'Premiums paid and benefits received are eligible for tax benefits as per prevailing income-tax laws — typically Section 80C (under the old regime) on premium and Section 10(10D) on maturity/death benefit subject to the specified conditions and limits. Please consult your tax advisor for your specific eligibility.',
  },
  {
    q: 'Is there a free-look period?',
    a: 'Yes. 30 days from the date of receipt of the policy document (electronic or physical) to review and return the policy if you disagree with the terms. A proportionate risk premium, medical expenses, and stamp duty are deducted before refund.',
  },
];

// ---------------- Simulated AI ----------------
function simulateAnswer(q) {
  const t = q.toLowerCase();
  if (!t.trim()) return '';
  if (/(romc|mortality|return of mortality|charges back)/.test(t)) {
    return 'Return of Mortality Charges (ROMC) means 100% of your life-cover charges are credited back into your fund value. You get them at the end of year 15 (all deducted up to then), every 5th year after that (the preceding 5 years of charges), and at maturity (any remaining). ROMC does not apply on extra mortality loading, GST/cess, top-up premiums, or if the policy is surrendered, discontinued, or paid-up.';
  }
  if (/(wealth booster|7%|allocation charge)/.test(t)) {
    return 'The Guaranteed Wealth Booster accumulates all your premium allocation charges at a guaranteed 7% p.a. (compounded annually) and adds the full amount back to your fund value at the end of the 15th policy year. This is why Bajaj Life Supreme is described as having an effectively zero premium allocation charge — the charges are returned with growth. Note: it excludes top-up premium allocation charges and GST.';
  }
  if (/(loyalty|addition|bonus|extra units)/.test(t)) {
    return 'Loyalty Additions start from the end of the 16th policy year and continue every year until maturity. Each year, 0.25% of the average fund value of the last 3 years (including the current year) is added as extra units — in the same proportion as your existing fund allocation. These do not apply on top-up premium fund value, or if the policy is surrendered, discontinued, or paid-up.';
  }
  if (/(tax|80c|10\(10d\)|deduction|exempt)/.test(t)) {
    return 'Premiums paid qualify for tax benefit under Section 80C (old regime) and the maturity/death proceeds may be exempt under Section 10(10D) — both subject to prevailing limits and the current Income-Tax Act. Tax laws change, so please consult your own tax advisor for your specific eligibility.';
  }
  if (/(withdraw|partial|liquidity|emergency)/.test(t)) {
    return 'You can make partial withdrawals after the mandatory 5-year lock-in. Minimum ₹5,000 per withdrawal. For Regular/Limited Pay you can withdraw up to 50% of your regular fund value in one go, and the balance must stay above 2× annualized premium. Top-up premiums have their own 5-year lock-in from date of each top-up. Systematic Partial Withdrawal (monthly/quarterly/half-yearly/yearly) is also available — no charge.';
  }
  if (/(lock-?in|5 year)/.test(t)) {
    return 'ULIPs in India have a mandatory 5-year lock-in from the IRDAI. During these 5 years, you cannot surrender or partially withdraw. If you stop paying premiums during this period, the policy becomes a Discontinued Life Policy and the fund value (minus discontinuance charges) moves to the Discontinued Life Policy Fund, paid out at the end of year 5 or revival.';
  }
  if (/(fund|invest|strategy|equity|debt|portfolio)/.test(t)) {
    return 'Bajaj Life Supreme offers 28+ funds across categories — pure equity (Pure Stock Fund II, Flexi Cap, Small Cap), thematic (India Consumption, Sustainable Equity), index-tracking (Nifty Alpha 50, BSE 500 Quality 50 and similar), hybrid (Dynamic Asset Allocation, Asset Allocation Fund II), and debt (Bond Fund, Debt Plus, Liquid). You can pick funds yourself under Investor Selectable Strategy, or use one of 5 pre-built strategies: Wheel of Life II, Trigger-Based II, Capital Preservation, and Automatic Transfer.';
  }
  if (/(variant|advantage|gold|horizon|inspire|builder|classic|diamond|elite|fortune)/.test(t)) {
    return 'There are 9 variants — Advantage, Builder, Classic, Diamond, Elite, Fortune, Gold, Horizon, Inspire. They differ mainly in premium allocation charges: from 6% year-1 on Advantage (annual mode) down to 0% on Gold, with Horizon and Inspire structured differently for specific profiles. You cannot switch variant after inception — pick carefully with your advisor.';
  }
  if (/(minimum|premium|cost|how much)/.test(t)) {
    return 'Minimum premium: ₹12,000/year annual, ₹6,000 half-yearly, ₹4,000 quarterly, ₹1,000 monthly, or ₹20,000 single premium. Top-ups start at ₹5,000. No upper limit, subject to Board Approved Underwriting. Monthly and quarterly modes are only via auto-debit. The minimum Sum Assured is 7× annualized premium for entry age under 50, 5× for 50+.';
  }
  if (/(death|nominee|family|pass away)/.test(t)) {
    return 'On death of the life assured during the policy term, the nominee receives the highest of: (a) Prevailing Sum Assured (including any top-up sum assured), (b) Fund Value on the date of intimation, or (c) 105% of Total Premiums Paid (including top-ups). The nominee can take it as a lump-sum or via the Settlement Option across up to 5 years. Suicide within 12 months of commencement/revival pays Fund Value only.';
  }
  if (/(switch|change fund|rebalance)/.test(t)) {
    return 'Under Investor Selectable Portfolio Strategy, you can switch funds any number of times — unlimited free switches. Minimum switch amount is ₹5,000 or the full fund value, whichever is lower. Under Wheel of Life II, Capital Preservation, Trigger-Based II, or Automatic Transfer strategies, the system rebalances for you automatically, and manual switches are not allowed.';
  }
  if (/(compare|mutual fund|sip|term insurance)/.test(t)) {
    return 'vs Mutual Funds: You also get life cover, ROMC, and a guaranteed wealth booster that mutual funds structurally cannot offer — but ULIPs have a 5-year lock-in and lower flexibility. vs Term Insurance: Term gives you a much larger sum assured for the same premium, but zero investment. Bajaj Life Supreme is a hybrid product — not a pure replacement for either. A common strategy is term for pure protection + ULIP/MF for investment based on tax and horizon.';
  }
  return "I can answer questions about Return of Mortality Charges, Guaranteed Wealth Booster, Loyalty Additions, the 9 variants, fund choices, tax benefits, lock-in, and comparisons with mutual funds. Try one of the suggested questions, or rephrase — I'll use only information from the official Bajaj Life Supreme brochure.";
}

const SUGGESTED_Q = [
  'What is ROMC and when do I get it?',
  'How does the 7% Wealth Booster work?',
  'ULIP vs Mutual Fund — which is better for me?',
  'What is the 5-year lock-in?',
  'Can I withdraw money in an emergency?',
];

// ---------------- Schema (JSON-LD) ----------------
const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: 'Bajaj Life Supreme',
      alternateName: 'Bajaj Life Supreme ULIP',
      description:
        'Unit-Linked Non-Participating Individual Life Savings Insurance Plan from Bajaj Life Insurance Limited. Combines market-linked investment returns with whole-life insurance protection. Features Return of Mortality Charges, 7% Guaranteed Wealth Booster, and Loyalty Additions.',
      brand: { '@type': 'Brand', name: 'Bajaj Life Insurance' },
      category: 'Unit-Linked Insurance Plan (ULIP)',
      identifier: '116L211V02',
      audience: { '@type': 'Audience', audienceType: 'Individual investors seeking long-term wealth creation with life cover' },
    },
    {
      '@type': 'FinancialProduct',
      name: 'Bajaj Life Supreme',
      provider: { '@type': 'FinancialService', name: 'Bajaj Life Insurance Limited' },
      category: 'ULIP',
      feesAndCommissionsSpecification:
        'Premium Allocation Charge (0-12% Year 1, tapering), Policy Administration Charge (0.09-0.20% of annualised premium), Fund Management Charge (0.50-1.35% p.a. depending on fund), Mortality Charge (returned via ROMC), Discontinuance Charge (applies only within first 4 years). All charges subject to applicable GST and cess.',
      interestRate: 'Market-linked returns; Guaranteed Wealth Booster at 7% p.a. on premium allocation charges',
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

// ============================================================
// Component
// ============================================================
export default function BajajLifeSupreme() {
  const [lang, setLang] = useState('en');
  const [langOpen, setLangOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [aiQuery, setAiQuery] = useState('');
  const [aiHistory, setAiHistory] = useState([]);
  const [aiThinking, setAiThinking] = useState(false);
  const aiEndRef = useRef(null);

  const t = I18N[lang];

  useEffect(() => {
    if (aiEndRef.current) aiEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [aiHistory]);

  const handleAsk = (customQ) => {
    const q = (customQ ?? aiQuery).trim();
    if (!q) return;
    setAiHistory(h => [...h, { role: 'user', text: q }]);
    setAiQuery('');
    setAiThinking(true);
    setTimeout(() => {
      setAiHistory(h => [...h, { role: 'ai', text: simulateAnswer(q) }]);
      setAiThinking(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-white" style={{ color: BRAND.ink }}>
      {/* Fonts + global tokens */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Manrope:wght@300;400;500;600;700;800&display=swap');
        :root {
          --brand: ${BRAND.primary};
          --brand-deep: ${BRAND.primaryDeep};
          --brand-light: ${BRAND.primaryLight};
          --brand-tint: ${BRAND.primaryTint};
          --cta: ${BRAND.cta};
          --ink: ${BRAND.ink};
          --body: ${BRAND.body};
          --line: ${BRAND.line};
          --soft: ${BRAND.soft};
        }
        html { scroll-behavior: smooth; }
        body, .font-body { font-family: 'Manrope', ui-sans-serif, system-ui, -apple-system, sans-serif; }
        .font-display { font-family: 'Fraunces', ui-serif, Georgia, serif; font-optical-sizing: auto; letter-spacing: -0.02em; }
        .grad-brand { background: linear-gradient(135deg, ${BRAND.primary} 0%, ${BRAND.primaryLight} 100%); }
        .grad-brand-soft { background: linear-gradient(135deg, #EAF2FB 0%, #F8FAFC 100%); }
        .text-grad-brand {
          background: linear-gradient(135deg, ${BRAND.primary} 0%, ${BRAND.primaryLight} 100%);
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
        }
        .card-shadow { box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(11, 92, 171, 0.06); }
        .card-shadow-hover:hover { box-shadow: 0 2px 4px rgba(15, 23, 42, 0.05), 0 16px 40px rgba(11, 92, 171, 0.12); }
        .cta-shadow { box-shadow: 0 8px 20px rgba(249, 115, 22, 0.32); }
        .hairline { border: 1px solid ${BRAND.line}; }
        .dot-grid {
          background-image: radial-gradient(${BRAND.primary}14 1px, transparent 1px);
          background-size: 24px 24px;
        }
        .fade-in { animation: fadeIn .6s ease-out both; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .rise { animation: rise .7s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        @keyframes rise { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .blink { animation: blink 1.2s infinite; }
        @keyframes blink { 0%,100% {opacity:1} 50% {opacity:.3} }
        .num-pill {
          font-variant-numeric: tabular-nums;
          font-feature-settings: "tnum" 1;
        }
      `}</style>

      {/* JSON-LD schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      {/* Regulatory strip */}
      <div className="w-full text-[11px] md:text-xs py-2 px-4 text-center text-white" style={{ background: BRAND.primaryDeep }}>
        <span className="opacity-90">
          IN THIS POLICY, THE INVESTMENT RISK IN THE INVESTMENT PORTFOLIO IS BORNE BY THE POLICYHOLDER · 5-year lock-in applies
        </span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b" style={{ borderColor: BRAND.line }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg grad-brand flex items-center justify-center">
              <span className="text-white font-display font-bold text-xl leading-none">B</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-semibold text-base md:text-lg" style={{ color: BRAND.primaryDeep }}>Bajaj Life</span>
              <span className="text-[10px] md:text-[11px] uppercase tracking-[0.18em] font-medium" style={{ color: BRAND.body }}>Supreme · ULIP</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium" style={{ color: BRAND.body }}>
            <a href="#why" className="hover:text-[color:var(--brand)] transition">{t.nav.why}</a>
            <a href="#how" className="hover:text-[color:var(--brand)] transition">{t.nav.how}</a>
            <a href="#benefits" className="hover:text-[color:var(--brand)] transition">{t.nav.benefits}</a>
            <a href="#compare" className="hover:text-[color:var(--brand)] transition">{t.nav.compare}</a>
            <a href="#ask" className="hover:text-[color:var(--brand)] transition">{t.nav.ask}</a>
            <a href="#faq" className="hover:text-[color:var(--brand)] transition">{t.nav.faq}</a>
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            {/* Language */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(o => !o)}
                className="flex items-center gap-1.5 px-2.5 md:px-3 h-9 rounded-lg hairline text-xs md:text-sm font-medium hover:bg-slate-50 transition"
              >
                <Globe className="w-4 h-4" style={{ color: BRAND.primary }} />
                <span className="hidden sm:inline">{LANGS.find(l => l.code === lang)?.label}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {langOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setLangOpen(false)} />
                  <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl card-shadow hairline py-1.5 z-40">
                    {LANGS.map(l => (
                      <button
                        key={l.code}
                        onClick={() => { setLang(l.code); setLangOpen(false); }}
                        className={`w-full text-left px-3.5 py-2 text-sm hover:bg-slate-50 transition flex items-center justify-between ${lang === l.code ? 'font-semibold' : ''}`}
                        style={{ color: lang === l.code ? BRAND.primary : BRAND.ink }}
                      >
                        {l.label}
                        {lang === l.code && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <a
              href="#cta"
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-sm font-semibold text-white transition cta-shadow"
              style={{ background: BRAND.cta }}
            >
              {t.ctaPrimary} <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileNav(m => !m)}
              className="lg:hidden w-9 h-9 rounded-lg hairline flex items-center justify-center"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>

        {mobileNav && (
          <div className="lg:hidden border-t px-5 py-4 space-y-3 bg-white" style={{ borderColor: BRAND.line }}>
            {['why','how','benefits','compare','ask','faq'].map(k => (
              <a key={k} href={`#${k}`} onClick={() => setMobileNav(false)} className="block text-sm font-medium" style={{ color: BRAND.body }}>
                {t.nav[k]}
              </a>
            ))}
            <a href="#cta" onClick={() => setMobileNav(false)} className="block text-center h-10 leading-10 rounded-lg text-sm font-semibold text-white" style={{ background: BRAND.cta }}>
              {t.ctaPrimary}
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-60 pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full opacity-30 blur-3xl pointer-events-none"
             style={{ background: 'radial-gradient(circle, #1E73BE 0%, transparent 70%)' }} />

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 pt-12 md:pt-20 pb-16 md:pb-24 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 rise">
            <div className="inline-flex items-center gap-2 px-3 h-7 rounded-full text-[11px] md:text-xs font-semibold tracking-wider uppercase"
                 style={{ background: BRAND.primaryTint, color: BRAND.primaryDeep }}>
              <Sparkles className="w-3.5 h-3.5" /> {t.heroKicker}
            </div>

            <h1 className="mt-5 font-display font-semibold text-[44px] leading-[1.05] md:text-[72px] md:leading-[1.02]">
              <span className="block" style={{ color: BRAND.ink }}>{t.heroHead1}</span>
              <span className="block text-grad-brand">{t.heroHead2}</span>
            </h1>

            <p className="mt-6 text-base md:text-lg max-w-xl leading-relaxed" style={{ color: BRAND.body }}>
              {t.heroSub}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 md:gap-4">
              <a
                href="#cta"
                className="inline-flex items-center gap-2 h-12 md:h-14 px-6 md:px-7 rounded-xl text-sm md:text-base font-semibold text-white transition cta-shadow hover:translate-y-[-1px]"
                style={{ background: BRAND.cta }}
              >
                {t.ctaPrimary} <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#ask"
                className="inline-flex items-center gap-2 h-12 md:h-14 px-6 md:px-7 rounded-xl text-sm md:text-base font-semibold transition hairline hover:bg-slate-50"
                style={{ color: BRAND.primaryDeep }}
              >
                <Bot className="w-4 h-4" /> {t.ctaSecondary}
              </a>
            </div>

            {/* Per day hook */}
            <div className="mt-8 inline-flex items-center gap-4 p-4 md:p-5 rounded-2xl hairline card-shadow bg-white">
              <div className="w-11 h-11 rounded-xl grad-brand flex items-center justify-center flex-shrink-0">
                <Coins className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider font-semibold" style={{ color: BRAND.body }}>
                  {t.startFrom}
                </div>
                <div className="flex items-baseline gap-1 font-display font-semibold" style={{ color: BRAND.ink }}>
                  <span className="text-[28px] md:text-[32px] leading-none num-pill">₹33</span>
                  <span className="text-base" style={{ color: BRAND.body }}>{t.perDay}</span>
                </div>
                <div className="text-[11px] mt-0.5" style={{ color: BRAND.body }}>
                  (₹12,000 minimum annual premium)
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-5 text-xs flex-wrap" style={{ color: BRAND.body }}>
              <div className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" style={{ color: BRAND.primary }} /> {t.trustSmall}</div>
              <div className="flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" style={{ color: BRAND.primary }} /> 5-year lock-in · IRDAI</div>
            </div>
          </div>

          {/* Illustration card */}
          <div className="lg:col-span-5 rise" style={{ animationDelay: '120ms' }}>
            <div className="relative bg-white hairline rounded-3xl p-6 md:p-8 card-shadow">
              <div className="absolute -top-3 right-6 grad-brand text-white text-[11px] font-semibold px-3 py-1 rounded-full tracking-wider uppercase">
                Sample illustration
              </div>

              <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: BRAND.body }}>
                Pawan, 40 · IT engineer
              </div>
              <div className="mt-1 text-sm" style={{ color: BRAND.body }}>
                ₹5,00,000/yr × 10 years · Whole Life · ₹50 L sum assured
              </div>

              <div className="mt-6 space-y-3">
                <Row k="Total premium paid" v="₹50,00,000" />
                <Row k="Guaranteed Wealth Booster (Yr 15)" v="₹3,63,134" highlight />
                <Row k="Loyalty Additions (total)" v="₹64,57,620" highlight />
                <Row k="ROMC at Yr 15" v="₹40,476" highlight />
                <div className="h-px" style={{ background: BRAND.line }} />
                <Row
                  k={<span className="font-semibold">Fund value at policy year 60</span>}
                  v={<span className="font-display font-semibold text-2xl num-pill" style={{ color: BRAND.primaryDeep }}>₹19.20 Cr</span>}
                />
                <div className="text-[11px] leading-relaxed italic pt-1" style={{ color: BRAND.body }}>
                  At 8% assumed return · Pure Stock Fund II · Returns are illustrative, not guaranteed. At 4% assumed return, fund value would be ₹2.39 Cr.
                </div>
              </div>
            </div>

            <div className="mt-4 px-4 py-3 rounded-xl text-[11px] leading-relaxed hairline"
                 style={{ background: BRAND.soft, color: BRAND.body }}>
              The assumed returns at 4% and 8% are illustrative and not guaranteed. NAVs may go up or down; investment risk is borne by the policyholder.
            </div>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="relative py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl">
            <SectionKicker>01 · Why this plan</SectionKicker>
            <h2 className="mt-3 font-display font-semibold text-4xl md:text-5xl leading-[1.05]">
              {t.why}
            </h2>
            <p className="mt-4 text-base md:text-lg" style={{ color: BRAND.body }}>
              {t.whySub}
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {WHY_ITEMS.map((w, i) => (
              <article
                key={w.title}
                className={`group relative bg-white hairline rounded-2xl p-6 md:p-7 card-shadow card-shadow-hover transition-all duration-300 ${i === 0 ? 'lg:col-span-2 lg:row-span-1' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl grad-brand-soft flex items-center justify-center">
                    <w.icon className="w-5 h-5" style={{ color: BRAND.primary }} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                        style={{ background: BRAND.primaryTint, color: BRAND.primaryDeep }}>
                    {w.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display font-semibold text-xl md:text-[22px] leading-snug">
                  {w.title}
                </h3>
                <p className="mt-2.5 text-sm md:text-[15px] leading-relaxed" style={{ color: BRAND.body }}>
                  {w.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="relative py-20 md:py-28" style={{ background: BRAND.soft }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl">
            <SectionKicker>02 · How it works</SectionKicker>
            <h2 className="mt-3 font-display font-semibold text-4xl md:text-5xl leading-[1.05]">
              Four decisions. One plan.
            </h2>
            <p className="mt-4 text-base md:text-lg" style={{ color: BRAND.body }}>
              Bajaj Life Supreme is built around four choices you make at the start — and the flexibility to change course after year 5.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_STEPS.map((s, i) => (
              <div key={s.n} className="relative bg-white hairline rounded-2xl p-6 card-shadow card-shadow-hover transition">
                <div className="font-display font-semibold text-[56px] leading-none text-grad-brand opacity-80">{s.n}</div>
                <h3 className="mt-3 font-display font-semibold text-lg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: BRAND.body }}>{s.body}</p>
                {i < HOW_STEPS.length - 1 && (
                  <ChevronRight className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 w-6 h-6" style={{ color: BRAND.primaryLight }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PERSONAS */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl">
            <SectionKicker>03 · Who should buy this</SectionKicker>
            <h2 className="mt-3 font-display font-semibold text-4xl md:text-5xl leading-[1.05]">
              Built for three kinds of people.
            </h2>
            <p className="mt-4 text-base md:text-lg" style={{ color: BRAND.body }}>
              If one of these sounds like you, a benefit illustration is worth 10 minutes of your time.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {PERSONAS.map((p, i) => (
              <div key={p.title} className="relative overflow-hidden bg-white hairline rounded-2xl p-7 card-shadow card-shadow-hover transition">
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10 grad-brand" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl grad-brand flex items-center justify-center">
                    <p.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="mt-5 text-[11px] uppercase tracking-[0.18em] font-bold" style={{ color: BRAND.primaryDeep }}>
                    {p.who}
                  </div>
                  <h3 className="mt-1.5 font-display font-semibold text-xl leading-snug">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: BRAND.body }}>{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="py-20 md:py-28" style={{ background: BRAND.soft }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl">
            <SectionKicker>04 · What you actually get</SectionKicker>
            <h2 className="mt-3 font-display font-semibold text-4xl md:text-5xl leading-[1.05]">
              Four benefits, every one of them written.
            </h2>
            <p className="mt-4 text-base md:text-lg" style={{ color: BRAND.body }}>
              Nothing implied, nothing hidden — these benefits are spelt out in the official policy contract.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-5 md:gap-6">
            {BENEFITS.map((b) => (
              <div key={b.title} className="bg-white hairline rounded-2xl p-6 md:p-8 card-shadow flex gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl grad-brand-soft flex items-center justify-center">
                  <b.icon className="w-5 h-5" style={{ color: BRAND.primary }} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xl">{b.title}</h3>
                  <p className="mt-2 text-sm md:text-[15px] leading-relaxed" style={{ color: BRAND.body }}>{b.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARE */}
      <section id="compare" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl">
            <SectionKicker>05 · How it compares</SectionKicker>
            <h2 className="mt-3 font-display font-semibold text-4xl md:text-5xl leading-[1.05]">
              ULIP <span style={{ color: BRAND.primaryLight }}>vs</span> Mutual Fund <span style={{ color: BRAND.primaryLight }}>vs</span> Term.
            </h2>
            <p className="mt-4 text-base md:text-lg" style={{ color: BRAND.body }}>
              A ULIP isn't a replacement for either — it's the middle path that gives you investment and cover in one contract.
            </p>
          </div>

          <div className="mt-12 bg-white hairline rounded-2xl overflow-hidden card-shadow">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[720px]">
                <thead>
                  <tr className="grad-brand text-white">
                    <th className="text-xs md:text-sm font-semibold uppercase tracking-wider py-5 px-5 md:px-7">Feature</th>
                    {COMPARISON.cols.map((c, i) => (
                      <th key={c} className={`text-xs md:text-sm font-semibold py-5 px-4 md:px-6 ${i === 0 ? 'bg-white/10' : ''}`}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.rows.map((r, i) => (
                    <tr key={r.label} className={i % 2 === 0 ? 'bg-white' : ''} style={{ background: i % 2 === 0 ? 'white' : BRAND.soft }}>
                      <td className="text-sm font-medium py-4 px-5 md:px-7" style={{ color: BRAND.ink }}>{r.label}</td>
                      {r.vals.map((v, j) => (
                        <td key={j} className={`py-4 px-4 md:px-6 text-sm ${j === 0 ? 'bg-[color:var(--brand-tint)]/40' : ''}`}>
                          {v === true && <Check className="w-5 h-5" style={{ color: BRAND.primary }} />}
                          {v === false && <X className="w-5 h-5" style={{ color: '#CBD5E1' }} />}
                          {typeof v === 'string' && <span style={{ color: BRAND.body }}>{v}</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ASK AI */}
      <section id="ask" className="py-20 md:py-28" style={{ background: BRAND.soft }}>
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <SectionKicker center>06 · Ask AI</SectionKicker>
            <h2 className="mt-3 font-display font-semibold text-4xl md:text-5xl leading-[1.05]">
              Questions? Ask our AI.
            </h2>
            <p className="mt-4 text-base md:text-lg" style={{ color: BRAND.body }}>
              Trained only on the official Bajaj Life Supreme brochure. No guessing, no sales pitches — just answers from the contract.
            </p>
          </div>

          <div className="mt-10 bg-white hairline rounded-3xl card-shadow overflow-hidden">
            {/* Chat window */}
            <div className="min-h-[220px] max-h-[440px] overflow-y-auto px-5 md:px-8 py-6 md:py-8 space-y-5">
              {aiHistory.length === 0 && !aiThinking && (
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full grad-brand flex items-center justify-center">
                    <Bot className="w-4.5 h-4.5 text-white" />
                  </div>
                  <div className="bg-[color:var(--brand-tint)] rounded-2xl rounded-tl-sm px-4 py-3 text-sm md:text-[15px] leading-relaxed max-w-[85%]" style={{ color: BRAND.ink }}>
                    Hi! I'm the Supreme AI assistant. Ask me anything about the plan — ROMC, Wealth Booster, fund choices, taxes, or how it compares to a mutual fund.
                  </div>
                </div>
              )}

              {aiHistory.map((m, i) => (
                <div key={i} className={`flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${m.role === 'user' ? 'bg-slate-200' : 'grad-brand'}`}>
                    {m.role === 'user' ? <Users className="w-4 h-4" style={{ color: BRAND.body }} /> : <Bot className="w-4 h-4 text-white" />}
                  </div>
                  <div
                    className={`rounded-2xl px-4 py-3 text-sm md:text-[15px] leading-relaxed max-w-[85%] ${m.role === 'user' ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
                    style={{
                      background: m.role === 'user' ? BRAND.primary : BRAND.primaryTint,
                      color: m.role === 'user' ? 'white' : BRAND.ink,
                    }}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {aiThinking && (
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full grad-brand flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-[color:var(--brand-tint)] rounded-2xl rounded-tl-sm px-4 py-3 text-sm">
                    <span className="inline-flex gap-1">
                      <span className="w-2 h-2 rounded-full blink" style={{ background: BRAND.primary }} />
                      <span className="w-2 h-2 rounded-full blink" style={{ background: BRAND.primary, animationDelay: '200ms' }} />
                      <span className="w-2 h-2 rounded-full blink" style={{ background: BRAND.primary, animationDelay: '400ms' }} />
                    </span>
                  </div>
                </div>
              )}
              <div ref={aiEndRef} />
            </div>

            {/* Suggestions */}
            {aiHistory.length === 0 && (
              <div className="px-5 md:px-8 pb-4 flex flex-wrap gap-2">
                {SUGGESTED_Q.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleAsk(q)}
                    className="text-xs md:text-sm px-3.5 py-2 rounded-full hairline font-medium hover:bg-slate-50 transition"
                    style={{ color: BRAND.primaryDeep }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => { e.preventDefault(); handleAsk(); }}
              className="flex items-center gap-2 p-3 md:p-4 border-t"
              style={{ borderColor: BRAND.line }}
            >
              <input
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="Ask anything about Bajaj Life Supreme…"
                className="flex-1 h-11 md:h-12 px-4 rounded-xl bg-slate-50 text-sm md:text-[15px] outline-none focus:bg-white focus:ring-2 transition"
                style={{ color: BRAND.ink }}
              />
              <button
                type="submit"
                disabled={!aiQuery.trim() || aiThinking}
                className="h-11 md:h-12 px-5 rounded-xl font-semibold text-white text-sm flex items-center gap-2 transition disabled:opacity-50"
                style={{ background: BRAND.primary }}
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Ask</span>
              </button>
            </form>
          </div>

          <p className="text-xs text-center mt-4 max-w-xl mx-auto" style={{ color: BRAND.body }}>
            Simulated AI responses for demo purposes, based on the official Bajaj Life Supreme brochure. Always refer to the policy document for exact contractual terms.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <SectionKicker center>07 · Answers</SectionKicker>
            <h2 className="mt-3 font-display font-semibold text-4xl md:text-5xl leading-[1.05]">
              Frequently asked.
            </h2>
            <p className="mt-4 text-base md:text-lg" style={{ color: BRAND.body }}>
              Direct answers, sourced straight from the policy document and brochure.
            </p>
          </div>

          <div className="mt-12 space-y-3">
            {FAQS.map((f, i) => {
              const open = faqOpen === i;
              return (
                <div
                  key={i}
                  className={`bg-white hairline rounded-2xl overflow-hidden transition-all ${open ? 'card-shadow' : ''}`}
                  style={{ borderColor: open ? BRAND.primaryLight : BRAND.line }}
                >
                  <button
                    onClick={() => setFaqOpen(open ? -1 : i)}
                    className="w-full flex items-start justify-between gap-4 text-left py-5 px-5 md:px-7"
                  >
                    <span className="font-display font-semibold text-base md:text-lg leading-snug pt-0.5" style={{ color: BRAND.ink }}>
                      {f.q}
                    </span>
                    <span
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform ${open ? 'rotate-180' : ''}`}
                      style={{ background: open ? BRAND.primary : BRAND.primaryTint }}
                    >
                      <ChevronDown className="w-4 h-4" style={{ color: open ? 'white' : BRAND.primary }} />
                    </span>
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-300 ease-out"
                    style={{ maxHeight: open ? '500px' : '0px' }}
                  >
                    <div className="px-5 md:px-7 pb-6 text-sm md:text-[15px] leading-relaxed" style={{ color: BRAND.body }}>
                      {f.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 grad-brand" />
        <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-5 md:px-8 text-center">
          <div className="inline-flex items-center gap-2 h-8 px-3.5 rounded-full bg-white/15 text-white text-xs font-semibold uppercase tracking-wider backdrop-blur">
            <Sparkles className="w-3.5 h-3.5" /> Get started in 2 minutes
          </div>
          <h2 className="mt-5 font-display font-semibold text-4xl md:text-6xl text-white leading-[1.02]">
            See the numbers for<br className="hidden md:block" /> your profile.
          </h2>
          <p className="mt-5 text-white/85 text-base md:text-lg max-w-xl mx-auto">
            Free benefit illustration based on your age, goal, and horizon. No obligation, no spam.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3 md:gap-4">
            <a
              href="tel:02267121212"
              className="inline-flex items-center gap-2 h-13 px-6 md:px-7 py-3.5 rounded-xl text-base font-semibold text-white transition cta-shadow hover:translate-y-[-1px]"
              style={{ background: BRAND.cta }}
            >
              <PhoneCall className="w-4 h-4" /> Get free illustration
            </a>
            <a
              href="#ask"
              className="inline-flex items-center gap-2 h-13 px-6 md:px-7 py-3.5 rounded-xl text-base font-semibold bg-white/10 text-white border border-white/30 hover:bg-white/20 transition backdrop-blur"
            >
              <Bot className="w-4 h-4" /> Keep asking questions
            </a>
          </div>

          <div className="mt-8 flex justify-center flex-wrap gap-x-6 gap-y-2 text-xs text-white/75">
            <span className="inline-flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> IRDAI regulated</span>
            <span className="inline-flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" /> Secure · encrypted</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 30-day free look</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t pt-14 pb-8" style={{ borderColor: BRAND.line }}>
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg grad-brand flex items-center justify-center">
                  <span className="text-white font-display font-bold text-xl leading-none">B</span>
                </div>
                <div className="font-display font-semibold text-lg" style={{ color: BRAND.primaryDeep }}>Bajaj Life Insurance</div>
              </div>
              <p className="mt-5 text-sm leading-relaxed" style={{ color: BRAND.body }}>
                Bajaj Life Insurance Limited (formerly Bajaj Allianz Life Insurance Company Limited). Bajaj Insurance House, Airport Road, Yerawada, Pune – 411006.
              </p>
              <p className="mt-3 text-xs" style={{ color: BRAND.body }}>
                IRDAI Regn. No. 116 · CIN U66010PN2001PLC015959 · UIN 116L211V02
              </p>
              <p className="mt-3 text-xs" style={{ color: BRAND.body }}>
                <span className="font-medium">Sales:</span> 022-6124 1800 · <span className="font-medium">Service:</span> 020-6712 1212
              </p>
            </div>

            <div className="md:col-span-3">
              <div className="text-xs uppercase tracking-wider font-bold" style={{ color: BRAND.ink }}>Product</div>
              <ul className="mt-4 space-y-2.5 text-sm" style={{ color: BRAND.body }}>
                <li><a href="#why" className="hover:text-[color:var(--brand)]">Why this plan</a></li>
                <li><a href="#how" className="hover:text-[color:var(--brand)]">How it works</a></li>
                <li><a href="#benefits" className="hover:text-[color:var(--brand)]">Benefits</a></li>
                <li><a href="#compare" className="hover:text-[color:var(--brand)]">ULIP vs Mutual Fund</a></li>
                <li><a href="#faq" className="hover:text-[color:var(--brand)]">FAQ</a></li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <div className="text-xs uppercase tracking-wider font-bold" style={{ color: BRAND.ink }}>Policy Resources</div>
              <ul className="mt-4 space-y-2.5 text-sm" style={{ color: BRAND.body }}>
                <li><a href="#" className="hover:text-[color:var(--brand)]">Download brochure (PDF)</a></li>
                <li><a href="#" className="hover:text-[color:var(--brand)]">Benefit illustration</a></li>
                <li><a href="#" className="hover:text-[color:var(--brand)]">Grievance redressal</a></li>
                <li><a href="https://bimabharosa.irdai.gov.in" className="hover:text-[color:var(--brand)]">Bima Bharosa (IRDAI)</a></li>
                <li><a href="#" className="hover:text-[color:var(--brand)]">Privacy & terms</a></li>
              </ul>
            </div>
          </div>

          {/* Disclosures */}
          <div className="mt-12 pt-8 border-t text-[11px] leading-relaxed space-y-3" style={{ borderColor: BRAND.line, color: BRAND.body }}>
            <p className="font-semibold" style={{ color: BRAND.ink }}>ULIP Risk Disclaimer</p>
            <p>
              Unit-Linked Insurance Products (ULIPs) are different from traditional insurance products and are subject to risk factors. The premium paid in ULIPs is subject to investment risks associated with capital markets. The NAV of the units may go up or down based on the performance of the fund and factors influencing the capital market, and the insured is responsible for his/her decisions. Bajaj Life Insurance is only the name of the Life Insurance Company and Bajaj Life Supreme is only the name of the unit-linked insurance contract and does not in any way indicate the quality of the contract, its future prospects or returns. The names of the funds do not indicate the quality of these plans, their future prospects or returns.
            </p>
            <p>
              <span className="font-semibold" style={{ color: BRAND.ink }}>5-Year Lock-in.</span> As per IRDAI regulations, the unit-linked insurance products do not offer any liquidity during the first five years of the contract. The policyholder will not be able to surrender or withdraw the monies invested in unit-linked insurance products completely or partially till the end of the fifth year. Goods and Services Tax (GST) is applicable as per prevailing tax laws. Tax benefits are subject to the prevailing provisions of the Income-Tax Act, 1961.
            </p>
            <p>
              <span className="font-semibold" style={{ color: BRAND.ink }}>BEWARE OF SPURIOUS PHONE CALLS AND FICTITIOUS/FRAUDULENT OFFERS.</span> IRDAI or its officials do not involve in activities like selling insurance policies, announcing bonus, or investment of premiums. Public receiving such calls are requested to lodge a police complaint.
            </p>
            <p className="pt-2">© {new Date().getFullYear()} Bajaj Life Insurance Limited. All rights reserved. The Logo of Bajaj Life Insurance Limited is provided on the basis of license given by Bajaj Finserv Limited.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ---------------- Sub-components ----------------
function SectionKicker({ children, center }) {
  return (
    <div className={`inline-flex items-center gap-2 text-[11px] md:text-xs uppercase tracking-[0.22em] font-bold ${center ? 'mx-auto' : ''}`} style={{ color: BRAND.primary }}>
      <span className="w-6 h-px" style={{ background: BRAND.primaryLight }} />
      {children}
    </div>
  );
}

function Row({ k, v, highlight }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="text-sm" style={{ color: BRAND.body }}>{k}</div>
      <div className={`text-sm font-semibold num-pill ${highlight ? '' : ''}`}
           style={{ color: highlight ? BRAND.primaryDeep : BRAND.ink }}>
        {v}
      </div>
    </div>
  );
}
