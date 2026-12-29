# AI Signal Museum | এআই সিগন্যাল জাদুঘর

A premium museum/exhibition-style interactive website presenting the AI updates of
**28 December 2026** as exhibits in wings (Frontier Models, Science & Safety,
Hardware & Policy, Machines & Tools, Society). English first with a full Bengali
translation toggle, light/dark theme toggle, wing filter + search, exhibit detail
modals, a guided-tour checklist saved on the device, a 25–28 December timeline,
a reality-check section separating proven facts from unverified claims, FAQ, and
a sources catalogue.

Built with Next.js 15 (App Router), React 19 and TypeScript. Static-export
compatible for GitHub Pages (`output: 'export'`, `basePath: '/ai-signal-museum'`).

**Status: PENDING APPROVAL — preview only, not live.** Proposed repository:
`ai-signal-museum`; predicted live URL after approval:
https://isahakdev.github.io/ai-signal-museum/

## AI updates reviewed (with sources and dates)

1. **Nvidia to become a frontier AI model company** — Jensen Huang on the
   No Priors podcast: open base models near leading general-purpose systems,
   partners specialise; admitted trailing in language models.
   Source: AI.info Daily, 28 Dec 2026 (TechSpot) — https://ai.info/daily/2026-12-28
2. **OpenAI claims a stronger BSD-conjecture proof** — internal AI, posted on
   GitHub, six days after a weaker-form claim on 19 Dec; two new math theories;
   **not independently verified yet**.
   Sources: All Advanced AI, 28 Dec 2026 — https://alladvancedai.com/blog/ai-news-december-28-2026 ;
   Hwani Studio (eight manuscripts dated 25 Dec, posted 27 Dec) — https://alt5713.com/news/2026-12-28
3. **Google DeepMind cryptanalysis safeguards on Gemini Carbon & Neon** —
   rollout began 27 Dec; blocks breaking widely used crypto / weakening hardness
   assumptions; post-quantum migration, audits, teaching and proofs still
   allowed; false refusals possible.
   Sources: All Advanced AI, 28 Dec 2026; AI.info Daily, 28 Dec 2026.
4. **US Export Control Modernization Act becomes law 1 Jan 2027** without a
   presidential signature (no veto); codifies Blackwell-class chip export limits
   to China in statute. Source: All Advanced AI, 28 Dec 2026 (AP).
5. **SK hynix HBM4E mass production** — 8-layer 32GB, >16Gbps/pin, >20% power
   efficiency vs HBM4, ahead of schedule, announced 27 Dec 2026.
   Sources: AI.info Daily, 28 Dec 2026 (SK hynix Newsroom); All Advanced AI.
6. **OpenMOSS ETA-RL-27B robot agent** — 27B, trained in simulation RL without
   human demonstrations, tested on two physical robot platforms, released
   26 Dec 2026 on Hugging Face. Sources: AI.info Daily, 28 Dec 2026; Hwani Studio.
7. **DeepSeek Search API image search** — text or reference image including a
   selected region/crop, same price as text search.
   Source: AI.info Daily, 28 Dec 2026 (DeepSeek).
8. **Anthropic Claude home-screen widgets** — Artifacts-powered, iOS/Android,
   beta, paid tiers from $20/month; early limits (slow generation ~30 min in
   WIRED's test, one app per widget). Source: All Advanced AI, 28 Dec 2026 (WIRED).
9. **Japan NII LLM-jp-4.2 8B Thinking** — open ~8.6B Japanese-focused reasoning
   model released 25 Dec 2026, beats its own 33B.
   Sources: Hwani Studio; AI.info Daily, 28 Dec 2026.
10. **Guangzhou court ruling** — blogger must apologise and pay 10,000 yuan for
    an unchecked AI-generated article with false claims; AI use does not excuse
    verification/labelling. Source: AI.info Daily, 28 Dec 2026 (Cailian Press).
11. **Mercor study** — human New Yorker-style captions beat GPT-6.2 Astra in
    74% of paired comparisons. Source: AI.info Daily, 28 Dec 2026.
12. **Grok 4.8 claim** — Musk claimed 27 Dec 2026 it beats Gemini 4 Neon on
    multiple benchmarks; **unverified claim** (older leaderboard had Grok 4.7
    #26 vs Neon #4). Source: All Advanced AI, 28 Dec 2026.

Photographs: Unsplash (images.unsplash.com), each URL verified HTTP 200 before use.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000/ai-signal-museum/

## Build (static export)

```bash
npm run build
```

Produces a static export in `out/`, ready for GitHub Pages under the
`/ai-signal-museum` base path — only after the owner's approval.
