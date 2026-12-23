# Champion Job-Change & CRM Enrichment Tracker — Project Specifications (`project_specs.md`)

> **Version:** MVP 1.0 (Zero-Config Local Edition)  
> **Design System:** Strictly governed by [`instructions/designer.md`](./instructions/designer.md) — **The Obsidian Signal Deck**  
> **Deployment Target:** Local dev verification first; GitHub Pages (`gh-pages -d dist`) only after explicit user confirmation.

---

## 1. Product Overview

**Champion Job-Change & CRM Enrichment Tracker** is a B2B Revenue Operations (RevOps) Signal-to-Action Engine that detects champion job changes, internal promotions, M&A domain rebrands, and contact database decay between two CRM snapshots (`T0` vs. `T1`). It protects renewal revenue by surfacing churn risks at Customer accounts and creates warm pipeline by generating First-90-Days outreach drafts for Target Accounts.

## 2. User Inputs

- **Built-in Demo Snapshots:** `SNAPSHOT_T0` (Jan 2026) and `SNAPSHOT_T1` (Jul 2026) with 12 realistic B2B contacts covering 6 deliberate edge cases.
- **Custom Snapshot Uploads:** Local JSON or CSV files pasted or uploaded via the **Upload Snapshots** modal to override demo data and re-run entity resolution live in the browser.
- **Triage & Workflow Actions:** Filter pills, search queries (`Cmd+K`), keyboard navigation (`J`/`K`/`Esc`/`Cmd+Enter`), tone selection (`Warm & Casual`, `Executive`, `Value-First`), inline draft edits, and status transitions (`Pending Review` → `Approved` → `Synced to CRM` / `Dismissed`).
- **Workspace Role Lens:** Switchable role chip (`RevOps`, `AE`, `CSM`) in the sidebar footer to preview role-specific focus.

## 3. Core Workflows

1. **Snapshot Ingestion & Entity Resolution:**
   - Primary anchor: normalized `linkedin_url` (lowercased, stripped of trailing slashes and query parameters).
   - Secondary anchor (fallback): fuzzy `full_name` match combined with historical company/domain similarity.
2. **Deterministic Signal Classification:**
   - `CHAMPION_JOB_CHANGE` — new domain + `is_champion === true` (Tier-1 Priority)
   - `INTERNAL_PROMOTION` — same domain + upgraded `seniority_tier` rank
   - `DOMAIN_REBRAND` — new domain with matching root company token or continuity guard (protected from false-positive job-change alerts)
   - `CONTACT_DECAY` — present in `T0`, missing or invalid email in `T1`
   - `NON_CHAMPION_MOVE` — new domain + `is_champion === false` (Low/Noise)
   - `STABLE` — no material change
3. **Dual-Action Re-Engagement Generation (Local Templates):**
   - For champion moves, generates both an **AE Warm Outreach Draft** (First 90 Days buyer psychology, zero robotic "I noticed on LinkedIn..." phrasing) and a **CSM Churn-Risk Alert** for the old account owner.
4. **Action Queue & Export:**
   - Interactive Kanban lanes (`Pending Review`, `Approved`, `Synced to CRM`) with live sidebar badge counts and **Export CRM-Ready CSV**.
5. **Snapshot Diff Viewer:**
   - Side-by-side `T0` vs. `T1` inspection showing match anchor used, field-level deltas, and formatted JSON diff in `JetBrains Mono`.

## 4. Tools & Stack (MVP 1)

- **Runtime & Build:** Vite + React 19 + TypeScript (`strict: true`, zero `any`)
- **Styling:** Tailwind CSS v4 + custom Obsidian Signal Deck CSS tokens (`Inter` & `JetBrains Mono`)
- **Icons:** `lucide-react`
- **Package Manager:** `pnpm` (never `npm`)
- **Future Phases (Deferred Until After MVP 1 Testing):**
  - *Tier 2:* Server-side API routes (`/api/diff`, `/api/enrich`, `/api/generate-outreach`), Gemini LLM integration, `.env.example`.
  - *Tier 3:* Supabase PostgreSQL + RLS, Auth & RBAC, Recharts Analytics.

## 5. Expected Outputs

- Interactive Revenue Radar dashboard (**Overview**, **Signal Feed**, **Action Queue**, **Snapshot Diff**)
- Dynamic KPI aggregations: Warm Pipeline Discovered, Renewal Risk Flagged, Champions Moved, Internal Promotions, Domain Rebrands Caught, Stale/Bounced Decay Flagged
- Editable AE outreach & CSM churn-risk drafts
- Downloadable **CRM-Ready CSV** export of approved/synced tasks

## 6. Data Storage

- **MVP 1:** Pure client-side React state (in-memory) with zero backend, database, or API keys required.

## 7. Deployment

- **Local Testing First:** `pnpm run dev` for interactive verification.
- **GitHub Pages (On Approval Only):** `vite.config.ts` uses `base: '/'` during local MVP testing; before pushing to GitHub, update `base` to `/<repo-name>/` and deploy via `pnpm run deploy` (`gh-pages -d dist`) only after explicit user confirmation.

## 8. Definition of "Done" (MVP 1)

- [ ] All 12 synthetic contacts and 6 planted edge cases accurately classified by `diffEngine.ts`.
- [ ] Strict adherence to `designer.md` (Obsidian `#0A0A0A`, radial atmosphere, glassmorphic layers, micro-luminance hairlines, pure white pill CTAs, `Inter` + `JetBrains Mono`, active-only semantic glows, zero default Shadcn styles).
- [ ] Signal Feed, Dual-Action AI Re-Engagement Drawer, Action Queue Kanban, Snapshot Diff Viewer, `Cmd+K` Command Palette, Custom Snapshot Upload Modal, and CSV Export all functional locally.
- [ ] `tsc --noEmit` and `pnpm run build` pass with zero errors or `any` types.
- [ ] Verified locally by the user before any GitHub push or Tier 2 expansion.

