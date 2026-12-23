export type AboutSlideId =
  | 'problem'
  | 'domain'
  | 'architecture'
  | 'stakeholders'
  | 'valuation'
  | 'career'
  | 'prompts'
  | 'enhancements';

export interface AboutSlideNavItem {
  id: AboutSlideId;
  number: string;
  label: string;
  shortTitle: string;
}

export const ABOUT_SLIDES: AboutSlideNavItem[] = [
  { id: 'problem', number: '1', label: 'Problem & Core Concept', shortTitle: 'Problem' },
  { id: 'domain', number: '2', label: 'Required Domain Knowledge', shortTitle: 'Domain' },
  { id: 'architecture', number: '3', label: 'Data Flow & Architecture', shortTitle: 'Architecture' },
  { id: 'stakeholders', number: '4', label: 'Stakeholders & Personas', shortTitle: 'Stakeholders' },
  { id: 'valuation', number: '5', label: 'Commercial Valuations', shortTitle: 'Valuations' },
  { id: 'career', number: '6', label: 'College & Resume Strategy', shortTitle: 'Resume' },
  { id: 'prompts', number: '7', label: 'AI Vibe-Coding Prompts', shortTitle: 'Prompts' },
  { id: 'enhancements', number: '8', label: 'Further Enhancements', shortTitle: 'Roadmap' },
];

export interface DomainTerm {
  term: string;
  category: 'Core Concept' | 'Data Engineering' | 'GTM Strategy';
  definition: string;
  whyItMatters: string;
}

export const DOMAIN_TERMS: DomainTerm[] = [
  {
    term: 'Entity Resolution & Identity Matching',
    category: 'Data Engineering',
    definition:
      'Linking two records across time as the exact same human being even when their email, job title, or company domain changes.',
    whyItMatters:
      'Matching strictly by email fails immediately when someone leaves a company. Using normalized LinkedIn URL slugs plus fuzzy name/domain matching solves this.',
  },
  {
    term: 'Champion Tiering & Buying Committee',
    category: 'GTM Strategy',
    definition:
      'Separating high-impact decision makers (e.g., VP/Director linked to Closed-Won deals) from low-touch or junior contacts.',
    whyItMatters:
      'Prevents alert fatigue. An Intern changing jobs is noise; a former Closed-Won Champion joining a Dream 100 Target Account is a Tier-1 pipeline signal.',
  },
  {
    term: 'Scheduled Batch CDC (Change-Data-Capture)',
    category: 'Data Engineering',
    definition:
      'Capturing periodic snapshots (T0 vs. T1) and diffing state deltas rather than relying on fragile real-time streaming.',
    whyItMatters:
      'Predictable, auditable, and cost-effective for CRM enrichment—runs cleanly on weekly, monthly, or quarterly schedules.',
  },
  {
    term: 'M&A / Domain Rebrand Guard',
    category: 'Data Engineering',
    definition:
      'Detecting when a company changes domains due to an acquisition or rebrand (e.g., cloudify.co → cloudify-global.com) while the person keeps the same role.',
    whyItMatters:
      'Avoids embarrassing false-positive "congrats on the new job!" emails and silently preserves CRM email hygiene.',
  },
  {
    term: 'Contact Decay & Sender Reputation',
    category: 'Core Concept',
    definition:
      'B2B contact databases decay ~25%–35% per year from layoffs, promotions, and job changes. Sending to dead addresses causes hard bounces.',
    whyItMatters:
      'High bounce rates hurt your entire domain sender reputation, pushing legitimate sales emails straight into spam folders.',
  },
  {
    term: 'First 90 Days Buyer Psychology',
    category: 'GTM Strategy',
    definition:
      'When a buyer joins a new company, their first 90 days are spent auditing existing tools and chasing quick wins to prove early impact.',
    whyItMatters:
      'Former champions are 3x–5x more likely to buy again in this window when approached naturally—never with robotic "I noticed on LinkedIn..." phrasing.',
  },
  {
    term: 'Lead Routing & SLA Workflows',
    category: 'GTM Strategy',
    definition:
      'Triggering two simultaneous, role-specific actions from one event: an AE warm outreach task and a CSM churn-risk alert.',
    whyItMatters:
      'Without clear ownership and rapid follow-up (SLA), warm pipeline cools off and silent renewals slip away.',
  },
];

export interface VibePromptItem {
  id: string;
  tier: 'Tier 1: MVP 1 — Zero-Config UI & Local Logic' | 'Tier 2: MVP 2 — Live Server-Side & LLM Integration' | 'Tier 3: Scaling for Enterprises — Persistence, Auth & Analytics';
  title: string;
  prompt: string;
}

export const VIBE_CODING_PROMPTS: VibePromptItem[] = [
  {
    id: '1.1',
    tier: 'Tier 1: MVP 1 — Zero-Config UI & Local Logic',
    title: 'Prompt 1.1: Project Scaffold & Synthetic CRM Snapshots',
    prompt: `Create a modern B2B SaaS web application called "ChampionPulse — Champion Job-Change & CRM Enrichment Tracker" using React (Next.js App Router or Vite + TypeScript) and Tailwind CSS with Lucide icons.

First, create a local data file \`src/data/mockSnapshots.ts\` containing two synthetic CRM contact snapshots taken 6 months apart: \`SNAPSHOT_T0\` (January) and \`SNAPSHOT_T1\` (July).

Each contact record must follow this TypeScript interface:
- contact_id: string
- full_name: string
- email: string
- linkedin_url: string
- company_name: string
- company_domain: string
- title: string
- seniority_tier: "C-Level" | "VP" | "Director" | "Manager" | "IC" | "Intern"
- account_status: "Customer" | "Target Account" | "Prospect" | "Churned"
- is_champion: boolean
- deal_value_at_stake: number
- last_opportunity_stage: "Closed-Won" | "Negotiation" | "Discovery" | "None"
- account_owner: string

Populate 12 realistic B2B contacts with these deliberate edge cases planted between T0 and T1:
1. Three "Star Champions" (is_champion: true, Closed-Won) who left existing Customer accounts and joined Target Accounts (changed company_name, company_domain, email, and title).
2. Two "Internal Promotions" (same company_domain, upgraded seniority_tier, e.g., Manager -> VP or Director -> C-Level).
3. One "Company Domain Shift / M&A Rebrand" (same person, same title, company_name changed slightly and domain shifted, e.g., \`cloudify.co\` -> \`cloudify-global.com\` — flag this so we don't falsely treat it as a job change).
4. Two "Stale / Bounced Decay" contacts (present in T0, missing or email invalid in T1).
5. One "Low-Priority Noise" mover (Intern or IC with \`is_champion: false\` who changed companies).
6. Three "Stable" contacts with zero changes.

Do not build external API calls yet. Build a clean, light-mode dashboard shell with a left sidebar (Overview, Signal Feed, Action Queue, Snapshot Diff Viewer) and a top header showing the active comparison window ("Jan 2026 → Jul 2026").`,
  },
  {
    id: '1.2',
    tier: 'Tier 1: MVP 1 — Zero-Config UI & Local Logic',
    title: 'Prompt 1.2: Deterministic Entity Resolution & Diff Engine',
    prompt: `Create a pure TypeScript diffing utility \`src/lib/diffEngine.ts\` that compares \`SNAPSHOT_T0\` and \`SNAPSHOT_T1\` and outputs classified signal events.

Implement a composite Entity Resolution strategy:
1. Primary Anchor: Match contacts across T0 and T1 by normalized \`linkedin_url\` (lowercased, stripped of trailing slashes and query params).
2. Secondary Anchor (Fallback): If \`linkedin_url\` is missing or mismatched, use fuzzy matching on \`full_name\` combined with historical domain similarity.

Classify each record into one of these signal types:
- \`CHAMPION_JOB_CHANGE\`: Different company_domain + \`is_champion === true\` (Priority: Tier-1)
- \`NON_CHAMPION_MOVE\`: Different company_domain + \`is_champion === false\` (Priority: Low/Noise)
- \`INTERNAL_PROMOTION\`: Same company_domain + higher \`seniority_tier\` rank
- \`DOMAIN_REBRAND\`: Different company_domain, but matching root company token or exact title/tenure continuity flagged as M&A/rebrand (do NOT classify as job change)
- \`CONTACT_DECAY\`: Present in T0, missing in T1
- \`STABLE\`: No meaningful change

Calculate summary KPIs dynamically from the diff results: Total Pipeline Opportunity (sum of \`deal_value_at_stake\` for moved champions), Renewal Risk ($) at old accounts, Total Champions Moved, Internal Promotions, Domain Rebrands Caught, and Bounced/Stale Contacts Flagged.

Wire these KPIs into the Overview page cards and render a filterable Signal Feed table with color-coded status badges, "Before → After" comparison pills, and a search bar.`,
  },
  {
    id: '1.3',
    tier: 'Tier 1: MVP 1 — Zero-Config UI & Local Logic',
    title: 'Prompt 1.3: Action Queue & Local Re-Engagement Templates',
    prompt: `Build the "Action Queue" and "Snapshot Diff Viewer" views using local React state so reps can act on signals immediately:

1. In the Signal Feed table, clicking any row opens a Slide-Over Detail Drawer showing the contact's full T0 vs T1 diff side-by-side.
2. Inside the Drawer for any \`CHAMPION_JOB_CHANGE\`, display two auto-populated draft tabs generated locally from template logic:
   - Tab A: "AE Warm Outreach Draft" (congratulating the champion on the new role at the Target Account, referencing their previous success).
   - Tab B: "CSM Churn-Risk Alert" (internal Slack/email alert for the old account owner warning that their champion left).
3. Include interactive buttons to "Approve & Add to Queue", "Mark as Sent", or "Dismiss / Archive". State changes must update immediately across the sidebar badge count and Action Queue Kanban view (Pending Review, Approved, Synced to CRM).
4. Add a "Run Custom Snapshot Upload" modal allowing users to paste or upload two local JSON/CSV files to override the default mock snapshots and re-run \`diffEngine.ts\` live in the browser.
5. Add an "Export CRM-Ready CSV" button that downloads the approved tasks as a formatted \`.csv\` file.`,
  },
  {
    id: '2.1',
    tier: 'Tier 2: MVP 2 — Live Server-Side & LLM Integration',
    title: 'Prompt 2.1: Server-Side API Routes & .env Configuration',
    prompt: `Refactor the application to support live server-side processing while preserving a seamless fallback to mock data when API keys aren't set:

1. Create a \`.env.example\` file defining:
   - \`GEMINI_API_KEY=\` (or \`OPENAI_API_KEY=\`)
   - \`ENRICHMENT_API_KEY=\` (for third-party B2B enrichment like People Data Labs / Apollo / Proxycurl)
   - \`USE_MOCK_FALLBACK=true\`
2. Build Next.js API Route Handlers (or Express/Edge functions):
   - \`POST /api/diff\`: Accepts \`t0\` and \`t1\` contact payloads, runs the server-side entity resolution and diffing engine, validates input schemas with Zod, and returns classified signal events and KPI metrics.
   - \`POST /api/enrich\`: Accepts a contact's \`linkedin_url\` or \`email\`, simulates an asynchronous third-party enrichment lookup (with realistic retry/backoff logic and rate-limit handling), and uses \`ENRICHMENT_API_KEY\` when configured.
3. Update the frontend to fetch asynchronously from these endpoints, adding clean Tailwind shimmer/skeleton loaders for the KPI cards, Signal Feed table, and Detail Drawer while requests are in flight. Add a clear toast notification system for API errors, rate limits, and successful syncs.`,
  },
  {
    id: '2.2',
    tier: 'Tier 2: MVP 2 — Live Server-Side & LLM Integration',
    title: 'Prompt 2.2: Deep LLM Integration for Contextual Re-Engagement',
    prompt: `Create a dedicated server-side endpoint \`POST /api/generate-outreach\` that integrates with the Gemini API (\`@google/genai\` or OpenAI SDK) using \`process.env.GEMINI_API_KEY\` securely on the server.

Input payload:
- Contact's T0 snapshot (old company, old title, deal value, opportunity stage)
- Contact's T1 snapshot (new company, new title, new domain)
- Signal classification (\`CHAMPION_JOB_CHANGE\`, \`INTERNAL_PROMOTION\`, etc.)
- Selected Tone (\`Warm & Casual\`, \`Executive & Concise\`, \`Value-First\`)

Prompt Engineering Requirements:
- Instruct the LLM to act as an elite B2B Enterprise Account Executive.
- Enforce "First 90 Days" buyer psychology: NEVER use robotic phrases like "I noticed on LinkedIn you switched jobs." Reference their past partnership win naturally and offer a low-friction "check-in" or quick win for their new role.
- Return structured JSON matching a Zod schema:
  - \`subject_line\`: string
  - \`ae_email_body\`: string
  - \`linkedin_dm\`: string (under 300 characters)
  - \`csm_churn_alert\`: string (internal summary with recommended next steps and renewal risk score 1–10)
  - \`reasoning\`: string (1-sentence explanation of why this angle works)

In the Detail Drawer UI, replace the static templates with a "Generate with AI" button, Tone Selector pills, streaming/loading skeleton state, and a "Regenerate" button. Include inline editable textareas so reps can tweak the AI draft before approving.`,
  },
  {
    id: '2.3',
    tier: 'Tier 2: MVP 2 — Live Server-Side & LLM Integration',
    title: 'Prompt 2.3: Webhook Sync & Async Batch Enrichment Queue',
    prompt: `Upgrade the "Run Sync" workflow to mimic a real-world Scheduled Batch CDC (Change-Data-Capture) pipeline:

1. Build a \`POST /api/webhooks/crm-sync\` endpoint that simulates pushing approved Action Queue items into HubSpot/Salesforce (logs structured upsert payloads, returns realistic CRM Task IDs, and handles partial failures gracefully).
2. Add a "Live Enrichment Queue" status bar in the top navigation showing real-time async progress when checking stale contacts (e.g., "Enriching 4/12 contacts..."). Use an optimistic UI update pattern when a rep moves a task to "Synced to CRM".`,
  },
  {
    id: '3.1',
    tier: 'Tier 3: Scaling for Enterprises — Persistence, Auth & Analytics',
    title: 'Prompt 3.1: Supabase / PostgreSQL Schema & Persistent Layer',
    prompt: `Integrate Supabase (PostgreSQL) as the persistent database layer across the entire application.

1. Generate a complete SQL migration file \`supabase/migrations/001_init.sql\` with proper foreign keys, timestamps, and indexes for:
   - \`organizations\` (multi-tenant workspace support)
   - \`contacts_snapshots\` (\`id\`, \`org_id\`, \`snapshot_label\`, \`captured_at\`, \`raw_data\` JSONB)
   - \`signal_events\` (\`id\`, \`org_id\`, \`contact_id\`, \`signal_type\`, \`priority\`, \`t0_data\`, \`t1_data\`, \`deal_value\`, \`status\`, \`created_at\`)
   - \`outreach_tasks\` (\`id\`, \`signal_event_id\`, \`assigned_owner\`, \`task_type\`, \`ai_draft_json\`, \`status\`, \`crm_task_id\`, \`updated_at\`)
   - \`audit_logs\` (tracks who approved, edited, or synced each task)
2. Add Row-Level Security (RLS) policies ensuring users can only read/write records belonging to their \`org_id\`.
3. Create a typed Supabase client helper (\`src/lib/supabase/server.ts\` and \`client.ts\`) and replace all remaining in-memory mock array mutations with real database CRUD operations (with automatic seed script \`npm run seed\` to populate the demo workspace).`,
  },
  {
    id: '3.2',
    tier: 'Tier 3: Scaling for Enterprises — Persistence, Auth & Analytics',
    title: 'Prompt 3.2: Authentication & Middleware Route Guards',
    prompt: `Implement secure user authentication and role-based access control (RBAC) using Supabase Auth:

1. Create clean \`/login\` and \`/signup\` pages matching the application's design system (supporting email/password and optional magic link).
2. Implement Next.js \`middleware.ts\` route guards that:
   - Protect all dashboard routes (\`/dashboard\`, \`/signals\`, \`/queue\`, \`/analytics\`, \`/settings\`).
   - Redirect unauthenticated requests to \`/login\`.
   - Secure API routes by verifying the active user session token before executing database writes or LLM calls.
3. Add a simple role selector in the Workspace Settings (\`Admin / RevOps\`, \`Account Executive\`, \`Customer Success Manager\`) that filters default views (e.g., CSMs default to Churn-Risk alerts; AEs default to Warm Pipeline tasks) and displays the user profile dropdown with Sign Out in the sidebar footer.`,
  },
  {
    id: '3.3',
    tier: 'Tier 3: Scaling for Enterprises — Persistence, Auth & Analytics',
    title: 'Prompt 3.3: Executive Analytics with Recharts',
    prompt: `Build a dedicated "Analytics & ROI" page (\`/analytics\`) powered by \`recharts\` with fully responsive chart containers:

1. **Pipeline Generated vs. Renewal Risk Saved (BarChart):** Grouped bar chart comparing the past 6 months of discovered warm pipeline ($) vs. protected churn-risk renewal dollars ($).
2. **Database Decay & Hygiene Breakdown (Pie/DonutChart):** Visualizing contact health proportions (Active/Stable, Champions Moved, Internal Promotions, Domain Rebrands, Stale/Bounced Decay).
3. **Time-to-Outreach Velocity (AreaChart):** Showing average days from job-change detection to first AE outreach task approved (highlighting the "First 90 Days" target benchmark line).
4. Add interactive tooltips, time-range filter pills (\`30D\`, \`90D\`, \`6M\`, \`YTD\`), and a compact summary export button ("Download Executive Summary PDF/CSV").`,
  },
  {
    id: '3.4',
    tier: 'Tier 3: Scaling for Enterprises — Persistence, Auth & Analytics',
    title: 'Prompt 3.4: Enterprise UX Polish & Unified Dark Mode',
    prompt: `Apply final enterprise-grade UX polish across every component and page:

1. Implement a unified Light / Dark / System Mode toggle in the top header using \`next-themes\` (or Tailwind \`dark:\` class strategy) with zero flash of unstyled content (FOUC). Ensure every table, slide-over drawer, skeleton loader, badge, and Recharts tooltip/axis adapts cleanly with high contrast in both modes.
2. Add keyboard shortcuts (\`Cmd+K\` / \`Ctrl+K\` Command Palette to search contacts and jump between views, \`Esc\` to close drawers, \`J\`/\`K\` to navigate rows in the Signal Feed).
3. Ensure full mobile and tablet responsiveness (collapsible sidebar drawer, horizontal scroll wrappers for wide CRM tables).
4. Add a polished Empty State illustration and Error Boundary fallback component so the app fails gracefully under any unexpected network condition.`,
  },
];

export const RESUME_BULLETS = [
  'Architected a Champion Job-Change & CRM Enrichment Tracker in React, TypeScript, and Tailwind CSS that diffs CRM snapshots to detect champion job changes, internal promotions, and contact decay.',
  'Engineered a composite Entity Resolution pipeline using normalized LinkedIn URLs and Levenshtein fuzzy matching, plus an M&A domain rebrand guard that eliminates false-positive job-change alerts.',
  'Built dual-action workflow automation generating First-90-Days AE warm outreach drafts and CSM churn-risk alerts with Kanban triage, keyboard shortcuts, and CRM-ready CSV export.',
];

