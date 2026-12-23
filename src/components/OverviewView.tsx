import { ArrowRight, ChevronRight, ShieldCheck, UserMinus } from 'lucide-react';
import { formatCurrency } from '../lib/outreachTemplates';
import { getInitials } from '../lib/signalTheme';
import {
  ActiveView,
  DashboardKPIs,
  SignalEvent,
  WorkspaceRole,
} from '../types/champion';
import { KpiBand } from './KpiBand';
import { SignalBadge } from './SignalBadge';
import { SignalTransitionPill } from './SignalTransitionPill';

interface OverviewViewProps {
  kpis: DashboardKPIs;
  signals: SignalEvent[];
  role: WorkspaceRole;
  onSelectSignal: (signal: SignalEvent) => void;
  onNavigate: (view: ActiveView) => void;
}

export function OverviewView({
  kpis,
  signals,
  role,
  onSelectSignal,
  onNavigate,
}: OverviewViewProps) {
  const prioritySignals = signals.filter((s) =>
    role === 'CSM'
      ? s.signalType === 'CHAMPION_JOB_CHANGE' || s.signalType === 'CONTACT_DECAY'
      : role === 'AE'
        ? s.signalType === 'CHAMPION_JOB_CHANGE' || s.signalType === 'INTERNAL_PROMOTION'
        : s.signalType === 'CHAMPION_JOB_CHANGE'
  );

  const guardAndHygiene = signals.filter(
    (s) => s.signalType === 'DOMAIN_REBRAND' || s.signalType === 'CONTACT_DECAY'
  );

  return (
    <div className="space-y-8 animate-fade-up">
      {/* KPI Glass Band */}
      <KpiBand kpis={kpis} />

      {/* Two-Column Revenue Spotlight */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left: Tier-1 Priority Queue */}
        <section className="xl:col-span-2 glass-panel rounded-2xl p-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#34D399] mb-1.5">
                {role === 'CSM'
                  ? 'Retention Radar'
                  : role === 'AE'
                    ? 'First 90 Days Pipeline'
                    : 'Tier-1 Revenue Signals'}
              </p>
              <h2 className="text-[20px] font-medium tracking-[-0.025em] text-white">
                {role === 'CSM'
                  ? 'Accounts Requiring Immediate Retention Action'
                  : role === 'AE'
                    ? 'Highest-Intent Warm Outreach Opportunities'
                    : 'Former Champions Ready for Re-Engagement'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('signals')}
              className="btn-glass px-4 py-2 text-[13px] inline-flex items-center gap-1.5"
            >
              View All Signals
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {prioritySignals.map((sig) => (
              <button
                key={sig.id}
                type="button"
                onClick={() => onSelectSignal(sig)}
                className="w-full text-left glass-panel-interactive rounded-2xl px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-white/[0.06] ring-1 ring-inset ring-white/[0.10] flex items-center justify-center text-[12px] font-semibold text-white shrink-0">
                    {getInitials(sig.fullName)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-[15px] font-medium text-white">
                        {sig.fullName}
                      </span>
                      <SignalBadge type={sig.signalType} compact />
                    </div>
                    <p className="text-[13px] text-[#A1A1AA] truncate mt-0.5">
                      {sig.t1?.title ?? sig.t0?.title} ·{' '}
                      <span className="text-[#71717A]">
                        {sig.t1?.account_status ?? sig.t0?.account_status}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-5 shrink-0">
                  <SignalTransitionPill signal={sig} />
                  <div className="text-right min-w-[84px]">
                    <p className="tabular-mono text-[14px] font-medium text-white">
                      {formatCurrency(sig.dealValueAtStake)}
                    </p>
                    <p className="text-[11px] text-[#71717A]">
                      {sig.queueStatus === 'SYNCED_TO_CRM'
                        ? 'Synced'
                        : sig.queueStatus === 'APPROVED'
                          ? 'Approved'
                          : 'Needs review'}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#71717A] group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Right: Signal Integrity & Hygiene Guard */}
        <section className="glass-panel rounded-2xl p-8 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FBBF24] mb-1.5">
                Deliverability & Guardrails
              </p>
              <h2 className="text-[20px] font-medium tracking-[-0.025em] text-white">
                Noise & False Positives Caught
              </h2>
            </div>

            <div className="space-y-3">
              {guardAndHygiene.map((sig) => (
                <button
                  key={sig.id}
                  type="button"
                  onClick={() => onSelectSignal(sig)}
                  className="w-full text-left rounded-xl p-4 bg-white/[0.03] hover:bg-white/[0.06] ring-1 ring-inset ring-white/[0.06] transition-all flex items-start gap-3"
                >
                  <span
                    className={`mt-0.5 w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                      sig.signalType === 'DOMAIN_REBRAND'
                        ? 'bg-[#FBBF24]/[0.12] text-[#FBBF24]'
                        : 'bg-[#FB7185]/[0.12] text-[#FB7185]'
                    }`}
                  >
                    {sig.signalType === 'DOMAIN_REBRAND' ? (
                      <ShieldCheck className="w-3.5 h-3.5" />
                    ) : (
                      <UserMinus className="w-3.5 h-3.5" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium text-white truncate">
                      {sig.fullName}
                    </p>
                    <p className="text-[12px] text-[#A1A1AA] line-clamp-2 mt-0.5 leading-relaxed">
                      {sig.reason}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-white/[0.06] flex items-center justify-between text-[12px] text-[#A1A1AA]">
            <span>
              <span className="tabular-mono text-white font-medium">
                {kpis.lowPriorityNoiseFiltered}
              </span>{' '}
              noise mover filtered
            </span>
            <span>
              <span className="tabular-mono text-white font-medium">
                {kpis.stableContacts}
              </span>{' '}
              stable
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}

