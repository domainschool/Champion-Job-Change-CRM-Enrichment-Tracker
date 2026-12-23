# Champion Job-Change & CRM Enrichment Tracker

A B2B Revenue Operations (RevOps) Signal-to-Action Engine built with Vite, React, TypeScript, and Tailwind CSS.

## What It Does
- **Composite Entity Resolution:** Matches CRM contacts across `T0` and `T1` snapshots using normalized `linkedin_url` slugs with a Levenshtein fuzzy-name fallback.
- **Deterministic Signal Classification:** Distinguishes Tier-1 Champion Job Changes, Internal Promotions, M&A Domain Rebrand Guards, Stale/Bounced Contact Decay, Low-Priority Noise, and Stable records.
- **Dual-Action Re-Engagement Drawer:** Generates First-90-Days AE warm outreach drafts (3 tones + LinkedIn DM) alongside CSM churn-risk alerts for departed customer advocates.
- **Action Queue & CSV Export:** Interactive Kanban lanes (`Pending Review` → `Approved` → `Synced to CRM`) with one-click CRM-ready CSV export.
- **Custom Snapshot Upload:** Paste or upload local JSON/CSV snapshots to run the diff engine live in the browser.
- **Interactive About & Learn Deck:** 8-slide educational walkthrough covering the business problem, domain concepts, architecture, stakeholders, commercial valuations, resume framing, and all vibe-coding prompts.

## Live Demo
Published on GitHub Pages: `https://domainschool.github.io/Champion-Job-Change-CRM-Enrichment-Tracker/`

## Local Development
```bash
pnpm install
pnpm run dev
```

## Build & Deploy
```bash
pnpm run build
pnpm run deploy
```
