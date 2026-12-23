# `design.md` — ChampionPulse Design System Specification

> **AI Builder Directive:** Use this file as the single source of truth for all UI, layout, typography, color, motion, and component architecture. Do not fall back to default Shadcn/UI borders, gray cards, or generic SaaS alert badges.

---

## 1. Design Concept & Philosophy

### Core Metaphor: **The Obsidian Signal Deck**

An enterprise revenue radar built with the precision of an aerospace telemetry deck and the polish of a cinematic dark-mode workspace. Instead of noisy spreadsheets and rigid gray boxes, every piece of CRM data floats on a deep obsidian canvas (`#0A0A0A`). High-value **Champion Moves** emit subtle colored luminescence so a sales rep or RevOps leader can spot $100k+ pipeline opportunities and churn risks in under two seconds.

*(Note: While we embrace the hyper-minimalist `#0A0A0A` canvas, generous breathing room, tight tracking, and glassmorphic surfaces from the reference thoughts, we override "zero borders everywhere" slightly for **micro-luminance hairlines** (`rgba(255,255,255,0.06)`–`0.08`) on interactive controls and dense diff tables. Pure borderless glassmorphic tables cause eye fatigue during long triage sessions; ultra-thin translucent hairlines preserve the borderless feel while maintaining crisp scannability.)*

### 3 Foundational UX Principles

1. **Signal Over Noise (Chromatic Restraint):** 90% of the viewport remains neutral obsidian, frosted glass, and pure white/silver typography. Saturated color is reserved **exclusively** for revenue signals (`Tier-1 Champion Move`, `Churn Risk`, `Promotion`, `Rebrand Guard`). If everything glows, nothing stands out.
2. **Spatial Generosity, Zero Clutter:** Cards, drawers, and panels use expansive padding (`p-6` to `p-8`) and wide gutters (`gap-6`). Secondary metadata stays muted until hovered or inspected inside the slide-over drawer.
3. **One-Tap Action Velocity:** Every signal flows left-to-right from **Detection → Verification → AI Action**. Reps should never leave the current screen or hunt through nested menus to approve a warm outreach draft or flag a churn risk.

---

## 2. Color System & Semantic Tokens

### Surface & Backgrounds

| Token Name | Hex / Value | HSL | Usage Role |
| --- | --- | --- | --- |
| `--bg-canvas` | `#0A0A0A` | `0 0% 4%` | Root viewport background (pure obsidian). |
| `--bg-atmosphere-primary` | `radial-gradient(circle at 18% 0%, rgba(16, 185, 129, 0.08), transparent 42%)` | — | Subtle top-left ambient depth glow behind KPIs. |
| `--bg-atmosphere-secondary` | `radial-gradient(circle at 85% 90%, rgba(99, 102, 241, 0.08), transparent 45%)` | — | Subtle bottom-right ambient depth glow behind workspace. |
| `--surface-glass` | `rgba(255, 255, 255, 0.04)` (`bg-white/[0.04]`) | `0 0% 100% / 0.04` | Primary cards, KPI tiles, sidebar, and list rows with `backdrop-blur-xl`. |
| `--surface-glass-hover` | `rgba(255, 255, 255, 0.07)` (`bg-white/[0.07]`) | `0 0% 100% / 0.07` | Hover state for interactive glass surfaces. |
| `--surface-overlay` | `rgba(14, 14, 16, 0.78)` | `240 7% 6% / 0.78` | Slide-over Detail Drawers, Command Palette (`Cmd+K`), and Modals with `backdrop-blur-2xl`. |
| `--border-hairline` | `rgba(255, 255, 255, 0.08)` | `0 0% 100% / 0.08` | Subtle edge definition on glass panels & active rows (never solid `#333` boxes). |

### Brand Primary & Secondary

| Token Name | Hex | HSL | Usage Role |
| --- | --- | --- | --- |
| `--brand-primary` | `#FFFFFF` | `0 0% 100%` | High-contrast primary CTAs (solid white pill button with `#0A0A0A` text). |
| `--brand-accent` | `#818CF8` | `234 89% 74%` | Soft Electric Indigo — AI drafting actions, active tab indicators, LLM streaming sparkles. |
| `--brand-accent-muted` | `rgba(129, 140, 248, 0.14)` | `234 89% 74% / 0.14` | Glass tint behind active navigation items and AI action badges. |

### Semantic Signals (Tailored to Revenue Operations)

Avoid harsh neon Bootstrap/Tailwind defaults. Each signal has a **Core Text/Icon** hue, a **Glass Tint** fill, and an **Active Glow** shadow.

| Signal Token | Core Hex | Glass Tint (`bg`) | Active Glow Shadow | Meaning in ChampionPulse |
| --- | --- | --- | --- | --- |
| `--signal-champion` (Success/Opportunity) | `#34D399` | `rgba(52, 211, 153, 0.12)` | `0 0 32px -6px rgba(52, 211, 153, 0.35)` | **Tier-1 Champion Move** — High-intent warm pipeline at a new Target Account. |
| `--signal-churn` (Destructive/Risk) | `#FB7185` | `rgba(251, 113, 133, 0.12)` | `0 0 32px -6px rgba(251, 113, 133, 0.35)` | **Churn Risk / Contact Decay** — Advocate left a Customer account or email bounced. |
| `--signal-promotion` (Info/Expansion) | `#38BDF8` | `rgba(56, 189, 248, 0.12)` | `0 0 28px -6px rgba(56, 189, 248, 0.30)` | **Internal Promotion** — Same domain, higher seniority/budget authority. |
| `--signal-rebrand` (Warning/Guard) | `#FBBF24` | `rgba(251, 191, 36, 0.10)` | `0 0 28px -6px rgba(251, 191, 36, 0.25)` | **Domain Shift / M&A Rebrand** — Protected from false-positive job-change alerts. |
| `--signal-neutral` | `#A1A1AA` | `rgba(255, 255, 255, 0.05)` | `none` | **Stable / Non-Champion Noise** — Visually recessed so reps skip it effortlessly. |

### Text Hierarchy

| Token Name | Hex | Opacity / Tailwind | Usage Role |
| --- | --- | --- | --- |
| `--text-primary` | `#FFFFFF` | `100%` | Headlines, KPI figures, contact names, primary button labels on dark. |
| `--text-secondary` | `#D4D4D8` | `85%` (`text-zinc-300`) | Body copy, AI outreach drafts, active table values. |
| `--text-muted` | `#71717A` | `55%` (`text-zinc-500`) | Metadata labels, timestamps, T0 historical values, inactive nav links. |
| `--text-inverse` | `#0A0A0A` | `100%` | Text inside solid pure-white primary action pills (`bg-white text-[#0A0A0A]`). |

### Contrast & Accessibility (WCAG Compliance)

* `--text-primary` (`#FFFFFF`) on `--bg-canvas` (`#0A0A0A`) achieves **~19.8:1** contrast (**WCAG AAA**).
* `--text-secondary` (`#D4D4D8`) on glass cards (`~#141414` composited) achieves **~12.6:1** (**WCAG AAA**).
* `--text-muted` (`#71717A`) is strictly reserved for secondary labels ≥ `12px` uppercase or decorative hints; interactive metadata must bump to `#A1A1AA` (`~7.4:1`, **WCAG AA+**).
* Semantic signal text (`#34D399`, `#FB7185`, `#38BDF8`, `#FBBF24`) all clear **≥ 7:1** against `#0A0A0A`. Never convey status by color alone—every badge pairs **Icon + Label + Color**.

---

## 3. Typography & Scale

### Font Families

* **Primary Interface & Display Font:** `Inter` (or `Geist Sans` for crisp Apple-like tightness). Enable OpenType `cv02`, `cv03`, `cv04`, `cv11`.
* **Monospace / Telemetry Font:** `JetBrains Mono` (or `Geist Mono`). Used strictly for email domains (`acmecorp.com → globex.io`), LinkedIn slugs, deal dollar values (`$125,000`), and JSON diffs. Enable `tabular-nums` on every numeric KPI and column so figures align vertically.

### Type Scale Hierarchy

| Role | Font Family | Size | Weight | Letter-Spacing | Line-Height | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| **Display / Hero KPI** | `Geist Sans` / `Inter` | `40px` (`2.5rem`) | `600` (SemiBold) | `-0.04em` (`tracking-tighter`) | `1.05` | Big KPI figures (`$420k`, `3 Moved`). |
| **H1 (Page Title)** | `Geist Sans` / `Inter` | `28px` (`1.75rem`) | `600` (SemiBold) | `-0.03em` (`tracking-tight`) | `1.2` | Top-level view headers (`Signal Feed`). |
| **H2 (Section / Drawer)** | `Geist Sans` / `Inter` | `20px` (`1.25rem`) | `500` (Medium) | `-0.025em` (`tracking-tight`) | `1.3` | Drawer contact names, modal titles. |
| **H3 (Card Title)** | `Geist Sans` / `Inter` | `15px` (`0.9375rem`) | `500` (Medium) | `-0.015em` | `1.4` | Card headers, tab labels. |
| **Body (Default)** | `Inter` | `14px` (`0.875rem`) | `400` (Regular) | `-0.005em` | `1.6` | AI outreach drafts, descriptions, inputs. |
| **Mono / Data Diff** | `JetBrains Mono` | `13px` (`0.8125rem`) | `400`–`500` | `-0.01em` | `1.5` | Domains, emails, T0→T1 diffs, JSON. |
| **Caption / Eyebrow** | `Inter` | `11px` (`0.6875rem`) | `600` (SemiBold) | `+0.08em` (`tracking-widest`) | `1.2` | Uppercase table column headers, badge labels. |

---

## 4. Spatial System & Elevation

### Grid & Base Unit

* **Base Grid:** Strict **4px / 8px** incremental scale.
* **Content Max-Width:** `1440px` centered inside the main stage, with generous horizontal margins (`px-8` desktop, `px-4` mobile).

### Component Spacing & Padding

* **KPI & Feature Cards:** `p-8` (`32px`) internal padding. Zero cramped boxes.
* **Signal Table Rows:** `px-6 py-5` (`24px` horizontal, `20px` vertical) to keep rows breathable like floating strips.
* **Slide-Over Detail Drawer:** `p-8` inner padding, `w-full max-w-[600px]`.
* **Section Gutters:** `gap-6` (`24px`) between cards; `space-y-8` (`32px`) between major vertical bands.

### Elevation & Depth (Glassmorphism Tokens)

Instead of heavy black drop-shadows or thick gray borders, depth is built via **translucent layering + backdrop blur + selective active luminescence**:

* **Border Radius Scale:**
* Panels, KPI Cards, Modals: `rounded-2xl` (`16px`)
* Interactive Rows, Input Fields, Tabs: `rounded-xl` (`12px`)
* Signal Pills, Buttons, Avatars: `rounded-full` (`9999px`)


* **Layer 0 (Canvas):** `#0A0A0A` with two soft radial background gradients (`opacity: 0.08`, fixed behind content).
* **Layer 1 (Resting Glass):** `bg-white/[0.04] backdrop-blur-xl` + subtle hairline `ring-1 ring-inset ring-white/[0.06]`. **No drop shadow at rest.**
* **Layer 2 (Active / Focused Glass):** `bg-white/[0.08] backdrop-blur-2xl` + `ring-1 ring-inset ring-white/[0.14]` + expansive colored ambient glow matching the signal type (e.g., `shadow-[0_0_40px_-8px_rgba(52,211,153,0.32)]` on an active Champion card).
* **Layer 3 (Floating Overlay):** `bg-[#0E0E10]/80 backdrop-blur-2xl` + `ring-1 ring-white/[0.10]` + `shadow-[0_24px_80px_rgba(0,0,0,0.85)]`.

---

## 5. Signature UI Components

### A. The Signal Transition Pill (`T0 → T1` Morph Badge)

*Solves the core problem:* Shows *what changed* between January and July in a single glance without forcing the rep to read two tables.

* **Anatomy:** A compact horizontal glass capsule (`rounded-full px-3.5 py-1.5`) displaying:
`[T0 Muted Value]` → `[Glowing Arrow Icon]` → `[T1 Pure White Value]`
*(Example: `acmecorp.com` → `globex.io`)*
* **States:**
* **Default:** `bg-white/[0.04]`, `T0` in `#71717A` with subtle strikethrough, `T1` in `#FFFFFF` medium weight.
* **Hover:** Background lifts to `bg-white/[0.08]`, hairline brightens.
* **Active (Tier-1 Champion):** Emits soft emerald ring (`ring-emerald-400/30`) and subtle `0 0 24px -6px rgba(52,211,153,0.3)` glow.
* **Disabled / Stable:** `opacity-40`, arrow replaced by `=` dash, zero glow.


* **UX Impact:** Eliminates horizontal eye-scanning across wide spreadsheets; compresses 2 columns into 1 scannable narrative.

### B. The Dual-Action AI Re-Engagement Drawer

*Solves the core problem:* A single champion job change requires two different workflows (AE warm outreach to the *new* company, CSM churn alert for the *old* company).

* **Anatomy:** A right-edge floating glass panel (`max-w-[600px]`, `p-8`, `backdrop-blur-2xl`) divided into:
1. **Header Strip:** Contact avatar, name (`H2`), signal pill, and deal value at stake in `JetBrains Mono`.
2. **Side-by-Side T0 vs. T1 Snapshot Card:** Two frosted mini-columns separated by a soft vertical divider showing Title, Company, Domain, and Opportunity Stage changes.
3. **Segmented Glass Tab Bar:** `AE Warm Outreach` (Emerald accent) vs. `CSM Churn Alert` (Rose accent).
4. **Tone Pill Selector + Live AI Draft Canvas:** `Warm & Casual` | `Executive` | `Value-First` pills above an editable translucent textarea (`bg-white/[0.03]`, `p-5`) with a shimmer skeleton state during generation.
5. **Sticky Footer Bar:** `Dismiss` (ghost text), `Copy Draft` (glass button), and **`Approve & Sync`** (solid `#FFFFFF` pill button with `#0A0A0A` text).


* **States:** Smooth `translate-x` spring slide-in (`cubic-bezier(0.16, 1, 0.3, 1)`). Pressing `Esc` closes; `Cmd+Enter` approves instantly.
* **UX Impact:** Keeps the rep anchored on the Signal Feed while turning passive CRM changes into ready-to-send revenue actions in under 10 seconds.

### C. The Snapshot Comparison Window Bar

*Solves the core problem:* Anchors the user in time so they always know which two CRM snapshots (`T0` vs. `T1`) are being diffed.

* **Anatomy:** A sleek pill anchored in the top header displaying `[Calendar Icon] Jan 2026` → `Jul 2026 [12 Contacts Diffed]` plus a compact **`Upload Snapshots`** ghost button.
* **States:** Shows subtle indigo pulsing dot during async enrichment (`Enriching 4/12...`). Turns emerald briefly on completion.
* **UX Impact:** Prevents confusion during batch testing and makes live status immediately visible without cluttering the dashboard.

---

## 6. Layout Architecture & Screen Flow Blueprint

### Main Shell Structure

* **Fixed Left Glass Rail (`w-[260px]` desktop, collapsible drawer mobile):**
* Translucent `bg-white/[0.02] backdrop-blur-xl` separated by a single right hairline (`border-r border-white/[0.06]`).
* Brand wordmark (`ChampionPulse` with a minimalist emerald radar dot).
* Navigation items (`p-3 rounded-xl`, generous spacing): **Overview**, **Signal Feed** (with live count badge), **Action Queue** (with pending count pill), **Snapshot Diff**, **Analytics**.
* Footer: User profile pill + workspace role chip (`RevOps` / `AE` / `CSM`) + Dark/Light toggle (defaulting to Dark Obsidian).


* **Minimal Top Header (`h-[72px] px-8`):**
* Left: Page Title (`H1`) + Snapshot Comparison Window Bar.
* Right: `Cmd+K` search pill + `Run Enrichment` glass button.



### Key Screen Walkthrough: **Signal Feed & Triage Workspace**

1. **Ambient Background:** `#0A0A0A` canvas layered with the two soft fixed radial gradients (Emerald top-left, Indigo bottom-right).
2. **KPI Glass Band (Top Row):** 3-column or 4-column grid (`gap-6`) of `p-8` frosted cards:
* *Warm Pipeline Discovered* (`$340,000`, emerald glow on hover).
* *Renewal Risk Flagged* (`$185,000`, rose tint icon).
* *Database Decay Caught* (`3 Bounced / 1 Rebrand Guarded`).


3. **Filter & Triage Pill Bar:** Floating horizontal row of borderless filter pills (`All Signals`, `Tier-1 Champions`, `Promotions`, `Domain Rebrands`, `Decay / Noise`). Active pill glows softly with `bg-white/[0.12] ring-1 ring-white/20`.
4. **Floating Glass Signal Rows:** Instead of a traditional bordered spreadsheet table, each contact renders as a spacious `rounded-2xl` frosted strip (`px-6 py-5 mb-3 bg-white/[0.03] hover:bg-white/[0.06]`) containing:
* Contact Name & Title
* Signature **Signal Transition Pill** (`old.com → new.com`)
* Priority / Classification Badge (Icon + Text)
* Deal Value (`tabular-nums JetBrains Mono`)
* Quick Action chevron (`Open Drawer →`)


5. **Interactive Drawer Flow:** Clicking any row highlights the row with its semantic glow shadow and slides open the **Dual-Action AI Re-Engagement Drawer** from the right over a dimmed, blurred backdrop.

---

## 7. Design Rule (Strict Enforcement)

**Do not use default Shadcn styles.**

* **NO** default `border-border` solid gray 1px boxes around cards or tables. Use `bg-white/[0.04] backdrop-blur-xl ring-1 ring-inset ring-white/[0.06]`.
* **NO** default flat `#020817` slate-blue backgrounds—strictly anchor to `#0A0A0A` pure obsidian with subtle radial atmospheric gradients.
* **NO** cramped `p-4` card interiors—maintain `p-6` to `p-8` generous spacing on all cards, modals, and drawers.
* **NO** generic saturated button fills (blue/red/green solid rectangles). Primary CTAs are **pure white pills (`#FFFFFF`) with `#0A0A0A` text**; secondary actions are translucent frosted glass.
* **Strictly adhere** to the tight display tracking (`-0.03em` to `-0.04em`), `JetBrains Mono` for data diffs/domains/dollars, and soft expansive colored drop-shadows **only** on active/focused elements.