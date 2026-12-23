import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  Copy,
  Database,
  DollarSign,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  ABOUT_SLIDES,
  AboutSlideId,
  DOMAIN_TERMS,
  DomainTerm,
  RESUME_BULLETS,
  VIBE_CODING_PROMPTS,
} from '../data/aboutSlidesData';

interface AboutViewProps {
  onCopyToast: (message: string) => void;
}

const SLIDE_ICONS: Record<AboutSlideId, typeof Compass> = {
  problem: Compass,
  domain: BookOpen,
  architecture: Database,
  stakeholders: Users,
  valuation: DollarSign,
  career: Briefcase,
  prompts: Code2,
  enhancements: Sparkles,
};

export function AboutView({ onCopyToast }: AboutViewProps) {
  const [activeSlide, setActiveSlide] = useState<AboutSlideId>('problem');
  const [termFilter, setTermFilter] = useState<'All' | DomainTerm['category']>('All');
  const [archMode, setArchMode] = useState<'mvp' | 'prod'>('mvp');
  const [expandedPromptId, setExpandedPromptId] = useState<string>('1.1');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeIndex = ABOUT_SLIDES.findIndex((s) => s.id === activeSlide);
  const prevSlide = activeIndex > 0 ? ABOUT_SLIDES[activeIndex - 1] : null;
  const nextSlide =
    activeIndex < ABOUT_SLIDES.length - 1 ? ABOUT_SLIDES[activeIndex + 1] : null;

  const copyText = async (text: string, id: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API fallback ignored
    }
    setCopiedId(id);
    onCopyToast(`Copied ${label}`);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
  };

  const renderProblemSlide = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="w-9 h-9 rounded-full bg-[#818CF8]/[0.14] ring-1 ring-inset ring-[#818CF8]/30 flex items-center justify-center shrink-0">
          <Compass className="w-4 h-4 text-[#818CF8]" />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#818CF8]">
            Slide 1 of 8
          </p>
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-white">
            The Business Problem: The Invisible Leak in Every B2B CRM
          </h2>
        </div>
      </div>

      <p className="text-[14px] text-[#D4D4D8] leading-[1.65]">
        In B2B SaaS, roughly <span className="tabular-mono text-white font-medium">25%–35%</span>{' '}
        of contact databases decay every single year due to layoffs, promotions, acquisitions, and
        job changes. When a power user or executive buyer (<strong className="text-white">Champion</strong>)
        leaves an existing customer account, two expensive revenue events fire at once—and 90% of
        teams never notice until it is too late.
      </p>

      {/* Problem Flow Diagram */}
      <div className="rounded-2xl p-6 bg-white/[0.03] ring-1 ring-inset ring-white/[0.07] space-y-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
          The Problem Flow
        </p>
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="flex-1 rounded-xl p-4 bg-[#FB7185]/[0.09] ring-1 ring-inset ring-[#FB7185]/25 text-center">
            <p className="text-[13px] font-medium text-[#FB7185]">Champion Leaves Customer</p>
            <p className="text-[11px] text-[#A1A1AA] mt-1">Advocate exits old company</p>
          </div>
          <ArrowRight className="w-4 h-4 text-[#71717A] shrink-0 self-center rotate-90 md:rotate-0" />
          <div className="flex-1 rounded-xl p-4 bg-[#FBBF24]/[0.09] ring-1 ring-inset ring-[#FBBF24]/25 text-center">
            <p className="text-[13px] font-medium text-[#FBBF24]">Silent CRM Decay & Bounces</p>
            <p className="text-[11px] text-[#A1A1AA] mt-1">Emails bounce & no alert fires</p>
          </div>
          <ArrowRight className="w-4 h-4 text-[#71717A] shrink-0 self-center rotate-90 md:rotate-0" />
          <div className="flex-1 rounded-xl p-4 bg-[#FB7185]/[0.12] ring-1 ring-inset ring-[#FB7185]/30 text-center">
            <p className="text-[13px] font-medium text-[#FB7185]">Lost Renewal + Missed Pipeline</p>
            <p className="text-[11px] text-[#A1A1AA] mt-1">$50k churn + $100k deal lost</p>
          </div>
        </div>
      </div>

      {/* Real-world story */}
      <div className="rounded-2xl p-6 bg-white/[0.02] ring-1 ring-inset ring-white/[0.06] space-y-3">
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#34D399]">
          A Real-World Example: Meet Maya
        </p>
        <p className="text-[14px] text-[#D4D4D8] leading-[1.65]">
          Last year, <strong className="text-white">Maya</strong> championed a{' '}
          <span className="tabular-mono text-white">$50,000</span> annual contract at her old
          company. Six months later, she becomes VP of Marketing at a Target Account on your Dream
          100 list. Without a tracker, your emails to <span className="tabular-mono text-[#A1A1AA]">maya@oldcompany.com</span>{' '}
          silently hard-bounce, your reps cold-call her new company unaware she is your biggest fan,
          and her replacement cancels the renewal at her old company.
        </p>
      </div>

      {/* Solution Flow */}
      <div className="rounded-2xl p-6 bg-[#34D399]/[0.06] ring-1 ring-inset ring-[#34D399]/20 space-y-2">
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#34D399]">
          The Solution: Champion Job-Change &amp; CRM Enrichment Tracker
        </p>
        <p className="text-[14px] text-[#D4D4D8] leading-[1.65]">
          Champion Job-Change &amp; CRM Enrichment Tracker continuously diffs CRM snapshots, isolates M&amp;A domain rebrands from true
          job switches using Entity Resolution, flags stale contacts before they harm sender
          reputation, and generates <strong className="text-white">two instant actions</strong> per
          champion move: a <span className="text-[#34D399]">warm First-90-Days AE outreach draft</span>{' '}
          and an internal <span className="text-[#FB7185]">CSM churn-risk alert</span>.
        </p>
      </div>
    </div>
  );

  const renderDomainSlide = () => {
    const categories: Array<'All' | DomainTerm['category']> = [
      'All',
      'Core Concept',
      'Data Engineering',
      'GTM Strategy',
    ];
    const filteredTerms =
      termFilter === 'All'
        ? DOMAIN_TERMS
        : DOMAIN_TERMS.filter((t) => t.category === termFilter);

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-[#38BDF8]/[0.14] ring-1 ring-inset ring-[#38BDF8]/30 flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4 text-[#38BDF8]" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#38BDF8]">
              Slide 2 of 8
            </p>
            <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-white">
              Required Domain Knowledge &amp; Key Concepts
            </h2>
          </div>
        </div>

        <p className="text-[14px] text-[#D4D4D8] leading-[1.65]">
          Syntax is easy to generate; <strong className="text-white">context is the real moat</strong>.
          To architect a world-class champion tracker, you need to understand the intersection of
          <strong className="text-white"> GTM (Go-To-Market) Engineering</strong> and{' '}
          <strong className="text-white">Data Pipeline Architecture</strong>.
        </p>

        {/* Filter pills */}
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setTermFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 text-[12px] transition-all ${
                termFilter === cat
                  ? 'bg-white/[0.12] text-white font-medium ring-1 ring-inset ring-white/20'
                  : 'bg-white/[0.03] text-[#A1A1AA] hover:text-white ring-1 ring-inset ring-white/[0.06]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Concept Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTerms.map((item) => (
            <div
              key={item.term}
              className="rounded-xl p-5 bg-white/[0.03] ring-1 ring-inset ring-white/[0.07] space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[14px] font-semibold text-white leading-snug">
                  {item.term}
                </h3>
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.06] text-[#A1A1AA]">
                  {item.category}
                </span>
              </div>
              <p className="text-[13px] text-[#D4D4D8] leading-relaxed">{item.definition}</p>
              <p className="text-[12px] text-[#A1A1AA] leading-relaxed pt-1 border-t border-white/[0.05]">
                <span className="text-[#818CF8] font-medium">Why it matters:</span>{' '}
                {item.whyItMatters}
              </p>
            </div>
          ))}
        </div>

        {/* Classification Matrix */}
        <div className="rounded-2xl p-5 bg-white/[0.02] ring-1 ring-inset ring-white/[0.06] space-y-3 overflow-x-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
            Change Classification Matrix
          </p>
          <table className="w-full text-left text-[12px] min-w-[540px]">
            <thead>
              <tr className="text-[#71717A] border-b border-white/[0.06]">
                <th className="py-2 pr-4 font-semibold uppercase tracking-wider text-[10px]">
                  Transition Type
                </th>
                <th className="py-2 pr-4 font-semibold uppercase tracking-wider text-[10px]">
                  What Changed?
                </th>
                <th className="py-2 font-semibold uppercase tracking-wider text-[10px]">
                  Action Generated
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] text-[#D4D4D8]">
              <tr>
                <td className="py-3 pr-4 font-medium text-[#34D399]">Champion Job Change</td>
                <td className="py-3 pr-4">New domain + is_champion = true</td>
                <td className="py-3">Alert AE (new deal) + CSM (churn risk)</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-[#38BDF8]">Internal Promotion</td>
                <td className="py-3 pr-4">Same domain + higher seniority_tier</td>
                <td className="py-3">Create Expansion / Upsell task</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-[#FBBF24]">Domain Shift / Rebrand</td>
                <td className="py-3 pr-4">Root token match + same title</td>
                <td className="py-3">Silently update email; do NOT spam</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-[#FB7185]">Contact Decay</td>
                <td className="py-3 pr-4">Missing in T1 or bounced email</td>
                <td className="py-3">Flag DO_NOT_EMAIL in hygiene queue</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderArchitectureSlide = () => {
    const steps =
      archMode === 'mvp'
        ? [
            { title: 'T0 & T1 Snapshots', detail: 'Synthetic mockSnapshots.ts or local JSON/CSV upload' },
            { title: 'Entity Resolution', detail: 'Normalized linkedin_url → fuzzy name fallback' },
            { title: 'Classifier Engine', detail: 'Pure TS diffEngine.ts + M&A rebrand guard' },
            { title: 'Template Generator', detail: 'Local First-90-Days AE & CSM draft engine' },
            { title: 'Action Queue & CSV', detail: 'In-memory Kanban triage + CRM-ready CSV export' },
          ]
        : [
            { title: 'CRM & Data Sources', detail: 'Salesforce / HubSpot OAuth + Apollo / PDL / Clay' },
            { title: 'Scheduled Batch CDC', detail: 'Cron job / serverless worker diffs T0 vs T1' },
            { title: 'Postgres (Supabase)', detail: 'Multi-tenant RLS tables + audit logs' },
            { title: 'LLM Enrichment Layer', detail: 'Server-side Gemini API with Zod structured JSON' },
            { title: 'Webhook Sync & Alerts', detail: 'Bidirectional CRM upserts + Slack/Teams alerts' },
          ];

    return (
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-[#818CF8]/[0.14] ring-1 ring-inset ring-[#818CF8]/30 flex items-center justify-center shrink-0">
              <Database className="w-4 h-4 text-[#818CF8]" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#818CF8]">
                Slide 3 of 8
              </p>
              <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-white">
                High-Level Data Flow &amp; Architecture
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-full bg-white/[0.04] ring-1 ring-inset ring-white/[0.08]">
            <button
              type="button"
              onClick={() => setArchMode('mvp')}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${
                archMode === 'mvp' ? 'bg-white text-[#0A0A0A]' : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              MVP 1 (Local)
            </button>
            <button
              type="button"
              onClick={() => setArchMode('prod')}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${
                archMode === 'prod' ? 'bg-white text-[#0A0A0A]' : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              Production Stack
            </button>
          </div>
        </div>

        <p className="text-[14px] text-[#D4D4D8] leading-[1.65]">
          Champion Job-Change &amp; CRM Enrichment Tracker uses the{' '}
          <strong className="text-white">Scheduled Batch Change-Data-Capture (CDC)</strong> pattern:
          compare two point-in-time snapshots, resolve human identities across changes, classify
          revenue impact, and route automated tasks to the right owner.
        </p>

        {/* Pipeline visual */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {steps.map((step, idx) => (
            <div
              key={step.title}
              className="rounded-xl p-4 bg-white/[0.03] ring-1 ring-inset ring-white/[0.08] space-y-2 relative"
            >
              <span className="tabular-mono text-[11px] font-semibold text-[#818CF8]">
                0{idx + 1}
              </span>
              <p className="text-[13px] font-semibold text-white leading-snug">{step.title}</p>
              <p className="text-[11px] text-[#A1A1AA] leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>

        {/* Planted Edge Cases */}
        <div className="rounded-2xl p-6 bg-white/[0.02] ring-1 ring-inset ring-white/[0.06] space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#FBBF24]" />
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#FBBF24]">
              6 Planted Edge Cases in Built-In Demo Data
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-[12px]">
            {[
              '3 Star Champions moving from Customer → Target Account',
              '2 Internal Promotions (Manager → VP, Director → CIO)',
              '1 M&A Rebrand (cloudify.co → cloudify-global.com)',
              '2 Stale / Bounced Decay records (missing + hard bounce)',
              '1 Low-Priority Noise mover (Intern → Junior IC)',
              '3 Stable contacts with zero material deltas',
            ].map((edge) => (
              <div
                key={edge}
                className="rounded-lg px-3.5 py-2.5 bg-white/[0.03] ring-1 ring-inset ring-white/[0.06] text-[#D4D4D8]"
              >
                {edge}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderStakeholdersSlide = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="w-9 h-9 rounded-full bg-[#34D399]/[0.14] ring-1 ring-inset ring-[#34D399]/30 flex items-center justify-center shrink-0">
          <Users className="w-4 h-4 text-[#34D399]" />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#34D399]">
            Slide 4 of 8
          </p>
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-white">
            Stakeholders, Users &amp; How They Use It
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            role: 'Revenue Operations (RevOps)',
            accent: '#818CF8',
            goal: 'Keep CRM clean & automate lead routing',
            usage:
              'Uploads or schedules snapshot diffs, tunes entity-resolution thresholds, audits M&A rebrand guards, and exports clean CRM-ready CSV/webhook payloads.',
          },
          {
            role: 'Account Executives (AEs)',
            accent: '#34D399',
            goal: 'Generate high-converting warm pipeline',
            usage:
              'Filters Signal Feed to Tier-1 Champions, opens the AI Re-Engagement Drawer, tweaks the First-90-Days email or LinkedIn DM, and approves outreach tasks.',
          },
          {
            role: 'Customer Success Managers (CSMs)',
            accent: '#FB7185',
            goal: 'Prevent silent logo churn at renewal',
            usage:
              'Switches workspace lens to CSM, reviews departed advocates at Customer accounts, assigns internal replacement buyers, and acts on churn-risk alerts within 72 hours.',
          },
          {
            role: 'SDRs & Marketing Ops',
            accent: '#FBBF24',
            goal: 'Protect email domain sender reputation',
            usage:
              'Monitors the Hygiene & Decay queue to suppress bounced/stale addresses as DO_NOT_EMAIL so outbound campaigns stay out of spam folders.',
          },
        ].map((p) => (
          <div
            key={p.role}
            className="rounded-2xl p-6 bg-white/[0.03] ring-1 ring-inset ring-white/[0.07] space-y-3"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: p.accent }}
              />
              <h3 className="text-[15px] font-semibold text-white">{p.role}</h3>
            </div>
            <p className="text-[12px] font-medium text-[#A1A1AA]">Primary Goal: {p.goal}</p>
            <p className="text-[13px] text-[#D4D4D8] leading-relaxed">{p.usage}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderValuationSlide = () => {
    const phases = [
      { phase: 'Discovery & RevOps Architecture', weeks: '1–2 wks', cost: '$10k – $20k' },
      { phase: 'UX / Obsidian Design System', weeks: '1–2 wks', cost: '$12k – $25k' },
      { phase: 'Frontend Dashboard & Diff UI', weeks: '2–3 wks', cost: '$18k – $35k' },
      { phase: 'CDC Pipeline, LLM & CRM Webhooks', weeks: '2–4 wks', cost: '$20k – $45k' },
      { phase: 'QA, Security, RLS & Deployment', weeks: '1–2 wks', cost: '$8k – $20k' },
    ];

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-[#FBBF24]/[0.14] ring-1 ring-inset ring-[#FBBF24]/30 flex items-center justify-center shrink-0">
            <DollarSign className="w-4 h-4 text-[#FBBF24]" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FBBF24]">
              Slide 5 of 8
            </p>
            <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-white">
              Commercial Valuations: Build vs. Consulting vs. Buy
            </h2>
          </div>
        </div>

        <p className="text-[14px] text-[#D4D4D8] leading-[1.65]">
          Enterprise champion-tracking SaaS tools (like UserGems or Champify) typically charge{' '}
          <span className="tabular-mono text-white font-medium">$20,000–$50,000+ / year</span>.
          Here is what an external software consulting firm would typically quote to design, build,
          and deploy a custom production version of the Champion Job-Change &amp; CRM Enrichment Tracker:
        </p>

        <div className="rounded-2xl p-6 bg-white/[0.03] ring-1 ring-inset ring-white/[0.07] space-y-4">
          <div className="divide-y divide-white/[0.06]">
            {phases.map((row) => (
              <div
                key={row.phase}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px]"
              >
                <span className="text-white font-medium">{row.phase}</span>
                <div className="flex items-center gap-6 tabular-mono">
                  <span className="text-[#A1A1AA]">{row.weeks}</span>
                  <span className="text-[#34D399] font-medium min-w-[100px] sm:text-right">
                    {row.cost}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-white/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-[14px] font-semibold text-white">
                Estimated Total Agency / Consulting Cost
              </p>
              <p className="text-[12px] text-[#71717A]">
                Excludes ongoing third-party enrichment API fees (PDL / Apollo / Clay)
              </p>
            </div>
            <div className="tabular-mono text-[26px] font-semibold tracking-[-0.03em] text-white">
              $68k – $145k
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCareerSlide = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="w-9 h-9 rounded-full bg-[#818CF8]/[0.14] ring-1 ring-inset ring-[#818CF8]/30 flex items-center justify-center shrink-0">
          <Briefcase className="w-4 h-4 text-[#818CF8]" />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#818CF8]">
            Slide 6 of 8
          </p>
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-white">
            College Application &amp; Resume Differentiation
          </h2>
        </div>
      </div>

      {/* Candidate A vs B */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl p-6 bg-white/[0.02] ring-1 ring-inset ring-white/[0.06] space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A]">
            Candidate A · Code-Only Framing
          </p>
          <p className="text-[14px] text-[#A1A1AA] italic leading-relaxed">
            &ldquo;I built a JSON diff viewer in React that compares two CSV files and displays the
            differences.&rdquo;
          </p>
        </div>

        <div className="rounded-2xl p-6 bg-[#34D399]/[0.07] ring-1 ring-inset ring-[#34D399]/25 space-y-2.5">
          <div className="flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-[#34D399]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#34D399]">
              Candidate B · Code + Domain Knowledge
            </p>
          </div>
          <p className="text-[14px] text-white leading-relaxed">
            &ldquo;I built a B2B Champion Job-Change Tracker that prevents CRM decay, isolates M&amp;A
            rebrands via entity resolution, protects renewal revenue by flagging churn risks, and
            drafts First-90-Days outreach.&rdquo;
          </p>
        </div>
      </div>

      {/* Copy-ready Resume Bullets */}
      <div className="rounded-2xl p-6 bg-white/[0.03] ring-1 ring-inset ring-white/[0.07] space-y-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
          Copy-Ready Resume Bullets
        </p>
        <div className="space-y-2.5">
          {RESUME_BULLETS.map((bullet, idx) => {
            const id = `bullet-${idx}`;
            const isCopied = copiedId === id;
            return (
              <div
                key={id}
                className="rounded-xl p-4 bg-white/[0.03] ring-1 ring-inset ring-white/[0.06] flex items-start justify-between gap-3"
              >
                <p className="text-[13px] text-[#D4D4D8] leading-relaxed">• {bullet}</p>
                <button
                  type="button"
                  onClick={() => copyText(bullet, id, 'resume bullet')}
                  className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.10] text-[#A1A1AA] hover:text-white shrink-0 transition-colors"
                  title="Copy bullet"
                >
                  {isCopied ? (
                    <Check className="w-3.5 h-3.5 text-[#34D399]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderPromptsSlide = () => (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <span className="w-9 h-9 rounded-full bg-[#818CF8]/[0.14] ring-1 ring-inset ring-[#818CF8]/30 flex items-center justify-center shrink-0">
          <Code2 className="w-4 h-4 text-[#818CF8]" />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#818CF8]">
            Slide 7 of 8
          </p>
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-white">
            AI Vibe-Coding Prompt Runway
          </h2>
        </div>
      </div>

      <p className="text-[14px] text-[#A1A1AA] leading-relaxed">
        Click any prompt block below to expand the exact sequential instructions from{' '}
        <span className="tabular-mono text-[#D4D4D8]">prompts.md</span> used to architect and scale
        this application.
      </p>

      <div className="space-y-2.5">
        {VIBE_CODING_PROMPTS.map((item) => {
          const isOpen = expandedPromptId === item.id;
          const isCopied = copiedId === `prompt-${item.id}`;
          const tierColor = item.id.startsWith('1')
            ? 'text-[#34D399] bg-[#34D399]/[0.12] ring-[#34D399]/25'
            : item.id.startsWith('2')
              ? 'text-[#38BDF8] bg-[#38BDF8]/[0.12] ring-[#38BDF8]/25'
              : 'text-[#818CF8] bg-[#818CF8]/[0.14] ring-[#818CF8]/30';

          return (
            <div
              key={item.id}
              className="rounded-xl overflow-hidden bg-white/[0.03] ring-1 ring-inset ring-white/[0.08] transition-all"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-white/[0.04] transition-colors">
                <button
                  type="button"
                  onClick={() => setExpandedPromptId(isOpen ? '' : item.id)}
                  className="flex items-center gap-3 min-w-0 flex-1 text-left"
                >
                  <span
                    className={`tabular-mono text-[11px] font-semibold px-2 py-0.5 rounded-md ring-1 ring-inset shrink-0 ${tierColor}`}
                  >
                    {item.id}
                  </span>
                  <span className="text-[14px] font-medium text-white truncate">
                    {item.title}
                  </span>
                </button>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => copyText(item.prompt, `prompt-${item.id}`, `Prompt ${item.id}`)}
                    className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.12] text-[#A1A1AA] hover:text-white transition-colors"
                    title={`Copy Prompt ${item.id}`}
                    aria-label={`Copy Prompt ${item.id}`}
                  >
                    {isCopied ? (
                      <Check className="w-3.5 h-3.5 text-[#34D399]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedPromptId(isOpen ? '' : item.id)}
                    className="p-2 rounded-lg hover:bg-white/[0.08] text-[#A1A1AA] hover:text-white transition-colors"
                    aria-label={isOpen ? 'Collapse prompt' : 'Expand prompt'}
                  >
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="px-4 pb-4 space-y-2">
                  <p className="text-[11px] text-[#71717A]">{item.tier}</p>
                  <pre className="rounded-xl p-5 bg-[#050506] ring-1 ring-inset ring-white/[0.07] tabular-mono text-[12px] text-[#D4D4D8] leading-[1.65] whitespace-pre-wrap break-words max-h-[380px] overflow-y-auto">
                    {item.prompt}
                  </pre>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderEnhancementsSlide = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="w-9 h-9 rounded-full bg-[#38BDF8]/[0.14] ring-1 ring-inset ring-[#38BDF8]/30 flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4 text-[#38BDF8]" />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#38BDF8]">
            Slide 8 of 8
          </p>
          <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-white">
            Further Enhancements &amp; Product Roadmap
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            tier: 'Tier 2 · Live AI & APIs',
            accent: '#38BDF8',
            items: [
              'Server-side /api/diff & /api/enrich routes with Zod validation',
              'Gemini API contextual outreach generation with tone controls',
              'Async batch enrichment queue with retry/backoff & rate limits',
              'Webhook CRM sync simulator returning HubSpot/Salesforce Task IDs',
            ],
          },
          {
            tier: 'Tier 3 · Enterprise Scale',
            accent: '#818CF8',
            items: [
              'Supabase PostgreSQL schema with Row-Level Security (RLS)',
              'Magic-link & RBAC auth (Admin/RevOps, AE, CSM)',
              'Recharts executive analytics (Pipeline vs Churn Risk Saved)',
              'Audit trail tracking who approved, edited, or synced each task',
            ],
          },
          {
            tier: 'Next-Horizon GTM Ideas',
            accent: '#34D399',
            items: [
              'Slack / Microsoft Teams instant alerts when Tier-1 Champions move',
              'Automated email deliverability verification before outreach',
              'Multi-quarter job trajectory timelines per buying committee',
              'Light / Dark / System mode toggle with zero FOUC',
            ],
          },
        ].map((col) => (
          <div
            key={col.tier}
            className="rounded-2xl p-6 bg-white/[0.03] ring-1 ring-inset ring-white/[0.07] space-y-4"
          >
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4" style={{ color: col.accent }} />
              <h3 className="text-[14px] font-semibold text-white">{col.tier}</h3>
            </div>
            <ul className="space-y-2.5 text-[13px] text-[#D4D4D8] leading-relaxed">
              {col.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                    style={{ backgroundColor: col.accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  const renderActiveSlide = () => {
    switch (activeSlide) {
      case 'problem':
        return renderProblemSlide();
      case 'domain':
        return renderDomainSlide();
      case 'architecture':
        return renderArchitectureSlide();
      case 'stakeholders':
        return renderStakeholdersSlide();
      case 'valuation':
        return renderValuationSlide();
      case 'career':
        return renderCareerSlide();
      case 'prompts':
        return renderPromptsSlide();
      case 'enhancements':
        return renderEnhancementsSlide();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-up">
      {/* Left Slide Navigation Tabs (matches inspiration layout) */}
      <aside className="lg:col-span-3 space-y-2 lg:sticky lg:top-[96px]">
        <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
          {ABOUT_SLIDES.map((slide) => {
            const Icon = SLIDE_ICONS[slide.id];
            const isActive = activeSlide === slide.id;

            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(slide.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] text-left transition-all duration-150 whitespace-nowrap lg:whitespace-normal shrink-0 lg:shrink lg:w-full ${
                  isActive
                    ? 'bg-[#818CF8]/[0.20] text-white font-semibold ring-1 ring-inset ring-[#818CF8]/40 shadow-glow-indigo'
                    : 'bg-white/[0.03] text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] ring-1 ring-inset ring-white/[0.06]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#818CF8]' : 'text-[#71717A]'
                  }`}
                />
                <span className="hidden lg:inline">
                  {slide.number}. {slide.label}
                </span>
                <span className="lg:hidden">
                  {slide.number}. {slide.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Slide Stage */}
      <section className="lg:col-span-9 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8">
        <div>{renderActiveSlide()}</div>

        {/* Slide Pagination Footer */}
        <footer className="pt-5 border-t border-white/[0.06] flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={!prevSlide}
            onClick={() => prevSlide && setActiveSlide(prevSlide.id)}
            className="btn-glass px-4 py-2 text-[13px] inline-flex items-center gap-2 disabled:opacity-30 disabled:pointer-events-none"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {prevSlide ? `${prevSlide.number}. ${prevSlide.shortTitle}` : 'Previous'}
            </span>
          </button>

          <span className="tabular-mono text-[12px] text-[#71717A]">
            {activeIndex + 1} / {ABOUT_SLIDES.length}
          </span>

          <button
            type="button"
            disabled={!nextSlide}
            onClick={() => nextSlide && setActiveSlide(nextSlide.id)}
            className="btn-primary-pill px-5 py-2 text-[13px] inline-flex items-center gap-2 disabled:opacity-30 disabled:pointer-events-none"
          >
            <span className="hidden sm:inline">
              {nextSlide ? `${nextSlide.number}. ${nextSlide.shortTitle}` : 'Done'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </footer>
      </section>
    </div>
  );
}

