import { ShieldAlert, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { formatCompactCurrency } from '../lib/outreachTemplates';
import { DashboardKPIs } from '../types/champion';

interface KpiBandProps {
  kpis: DashboardKPIs;
  compact?: boolean;
}

export function KpiBand({ kpis, compact = false }: KpiBandProps) {
  const paddingClass = compact ? 'p-6' : 'p-8';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {/* Warm Pipeline Discovered */}
      <div
        className={`glass-panel rounded-2xl ${paddingClass} group transition-all duration-200 hover:bg-white/[0.06] hover:shadow-glow-champion`}
      >
        <div className="flex items-center justify-between mb-5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
            Warm Pipeline
          </span>
          <span className="w-8 h-8 rounded-full bg-[#34D399]/[0.12] ring-1 ring-inset ring-[#34D399]/25 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#34D399]" />
          </span>
        </div>
        <div className="tabular-mono text-[40px] font-semibold tracking-[-0.04em] leading-[1.05] text-white">
          {formatCompactCurrency(kpis.warmPipelineOpportunity)}
        </div>
        <p className="mt-3 text-[13px] text-[#A1A1AA]">
          <span className="text-[#34D399] font-medium tabular-mono">
            {kpis.championsMoved} moved
          </span>{' '}
          to Target Accounts
        </p>
      </div>

      {/* Renewal Risk Flagged */}
      <div
        className={`glass-panel rounded-2xl ${paddingClass} group transition-all duration-200 hover:bg-white/[0.06] hover:shadow-glow-churn`}
      >
        <div className="flex items-center justify-between mb-5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
            Renewal Risk
          </span>
          <span className="w-8 h-8 rounded-full bg-[#FB7185]/[0.12] ring-1 ring-inset ring-[#FB7185]/25 flex items-center justify-center">
            <ShieldAlert className="w-4 h-4 text-[#FB7185]" />
          </span>
        </div>
        <div className="tabular-mono text-[40px] font-semibold tracking-[-0.04em] leading-[1.05] text-white">
          {formatCompactCurrency(kpis.renewalRiskAtStake)}
        </div>
        <p className="mt-3 text-[13px] text-[#A1A1AA]">
          Departed advocates & decayed customers
        </p>
      </div>

      {/* Internal Promotions */}
      <div
        className={`glass-panel rounded-2xl ${paddingClass} group transition-all duration-200 hover:bg-white/[0.06] hover:shadow-glow-promotion`}
      >
        <div className="flex items-center justify-between mb-5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
            Expansion Signals
          </span>
          <span className="w-8 h-8 rounded-full bg-[#38BDF8]/[0.12] ring-1 ring-inset ring-[#38BDF8]/25 flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-[#38BDF8]" />
          </span>
        </div>
        <div className="tabular-mono text-[40px] font-semibold tracking-[-0.04em] leading-[1.05] text-white">
          {kpis.internalPromotions}
        </div>
        <p className="mt-3 text-[13px] text-[#A1A1AA]">
          Internal promotions with new budget
        </p>
      </div>

      {/* Database Decay & Rebrand Guard */}
      <div
        className={`glass-panel rounded-2xl ${paddingClass} group transition-all duration-200 hover:bg-white/[0.06] hover:shadow-glow-rebrand`}
      >
        <div className="flex items-center justify-between mb-5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
            Hygiene & Guard
          </span>
          <span className="w-8 h-8 rounded-full bg-[#FBBF24]/[0.10] ring-1 ring-inset ring-[#FBBF24]/25 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-[#FBBF24]" />
          </span>
        </div>
        <div className="tabular-mono text-[40px] font-semibold tracking-[-0.04em] leading-[1.05] text-white">
          {kpis.staleOrBouncedFlagged + kpis.domainRebrandsCaught}
        </div>
        <p className="mt-3 text-[13px] text-[#A1A1AA]">
          <span className="text-[#FB7185] tabular-mono">
            {kpis.staleOrBouncedFlagged} decay
          </span>{' '}
          ·{' '}
          <span className="text-[#FBBF24] tabular-mono">
            {kpis.domainRebrandsCaught} rebrand guarded
          </span>
        </p>
      </div>
    </div>
  );
}

