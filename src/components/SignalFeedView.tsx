import { ChevronRight, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { formatCurrency } from '../lib/outreachTemplates';
import { getInitials, SIGNAL_THEME } from '../lib/signalTheme';
import { SignalEvent, SignalType } from '../types/champion';
import { SignalBadge } from './SignalBadge';
import { SignalTransitionPill } from './SignalTransitionPill';

export type SignalFilterKey =
  | 'ALL'
  | 'CHAMPION_JOB_CHANGE'
  | 'INTERNAL_PROMOTION'
  | 'DOMAIN_REBRAND'
  | 'DECAY_NOISE';

interface SignalFeedViewProps {
  signals: SignalEvent[];
  filter: SignalFilterKey;
  onChangeFilter: (filter: SignalFilterKey) => void;
  searchQuery: string;
  onChangeSearch: (query: string) => void;
  selectedSignalId: string | null;
  onSelectSignal: (signal: SignalEvent) => void;
}

const FILTER_OPTIONS: Array<{
  key: SignalFilterKey;
  label: string;
  dotColor?: string;
}> = [
  { key: 'ALL', label: 'All Signals' },
  { key: 'CHAMPION_JOB_CHANGE', label: 'Tier-1 Champions', dotColor: '#34D399' },
  { key: 'INTERNAL_PROMOTION', label: 'Promotions', dotColor: '#38BDF8' },
  { key: 'DOMAIN_REBRAND', label: 'Domain Rebrands', dotColor: '#FBBF24' },
  { key: 'DECAY_NOISE', label: 'Decay / Noise', dotColor: '#FB7185' },
];

export function filterSignals(
  signals: SignalEvent[],
  filter: SignalFilterKey,
  searchQuery: string
): SignalEvent[] {
  const q = searchQuery.trim().toLowerCase();

  return signals.filter((sig) => {
    const matchesFilter =
      filter === 'ALL'
        ? true
        : filter === 'DECAY_NOISE'
          ? sig.signalType === 'CONTACT_DECAY' || sig.signalType === 'NON_CHAMPION_MOVE'
          : sig.signalType === (filter as SignalType);

    if (!matchesFilter) return false;
    if (!q) return true;

    const haystack = [
      sig.fullName,
      sig.t0?.company_name ?? '',
      sig.t0?.company_domain ?? '',
      sig.t0?.title ?? '',
      sig.t1?.company_name ?? '',
      sig.t1?.company_domain ?? '',
      sig.t1?.title ?? '',
      sig.signalType,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function SignalFeedView({
  signals,
  filter,
  onChangeFilter,
  searchQuery,
  onChangeSearch,
  selectedSignalId,
  onSelectSignal,
}: SignalFeedViewProps) {
  const visible = filterSignals(signals, filter, searchQuery);

  const countForFilter = (key: SignalFilterKey): number =>
    filterSignals(signals, key, '').length;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Floating Filter & Search Pill Bar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => onChangeFilter(opt.key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] whitespace-nowrap transition-all duration-150 ${
                  active
                    ? 'bg-white/[0.12] text-white font-medium ring-1 ring-inset ring-white/20'
                    : 'bg-white/[0.03] text-[#A1A1AA] hover:text-white hover:bg-white/[0.07] ring-1 ring-inset ring-white/[0.06]'
                }`}
              >
                {opt.dotColor && (
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: opt.dotColor }}
                  />
                )}
                <span>{opt.label}</span>
                <span className="tabular-mono text-[11px] text-[#71717A]">
                  {countForFilter(opt.key)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full xl:w-[300px] shrink-0">
          <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Filter contact, company, domain..."
            className="w-full rounded-full pl-10 pr-4 py-2 text-[13px] bg-white/[0.04] text-white placeholder:text-[#71717A] ring-1 ring-inset ring-white/[0.08] focus:outline-none focus:ring-[#818CF8]/50 focus:bg-white/[0.06] transition-all"
          />
        </div>
      </div>

      {/* Column Eyebrows */}
      <div className="hidden lg:grid grid-cols-12 px-6 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A]">
        <div className="col-span-4">Contact & Role</div>
        <div className="col-span-4">T0 → T1 Transition</div>
        <div className="col-span-2">Signal</div>
        <div className="col-span-2 text-right">Value at Stake</div>
      </div>

      {/* Floating Glass Signal Rows */}
      {visible.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center space-y-4">
          <div className="w-11 h-11 rounded-full bg-white/[0.05] ring-1 ring-inset ring-white/[0.08] flex items-center justify-center mx-auto text-[#A1A1AA]">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <p className="text-[15px] font-medium text-white">No matching signals</p>
            <p className="text-[13px] text-[#A1A1AA]">
              Adjust your filter pill or clear the search query to see all CRM transitions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onChangeFilter('ALL');
              onChangeSearch('');
            }}
            className="btn-glass px-4 py-2 text-[13px] inline-flex items-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((sig) => {
            const isSelected = selectedSignalId === sig.id;
            const theme = SIGNAL_THEME[sig.signalType];
            const isStable = sig.signalType === 'STABLE';
            const isNoise = sig.signalType === 'NON_CHAMPION_MOVE';

            return (
              <button
                key={sig.id}
                type="button"
                onClick={() => onSelectSignal(sig)}
                className={`w-full text-left rounded-2xl px-6 py-5 transition-all duration-200 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 group ${
                  isSelected
                    ? 'bg-white/[0.08] backdrop-blur-2xl ring-1 ring-inset ring-white/[0.16]'
                    : 'bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-xl ring-1 ring-inset ring-white/[0.06] hover:ring-white/[0.12]'
                } ${isStable ? 'opacity-65 hover:opacity-100' : isNoise ? 'opacity-80 hover:opacity-100' : ''}`}
                style={{
                  boxShadow:
                    isSelected && theme.glowShadow !== 'none'
                      ? theme.glowShadow
                      : undefined,
                }}
              >
                {/* Contact & Role */}
                <div className="lg:col-span-4 flex items-center gap-3.5 min-w-0">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-semibold shrink-0 ring-1 ring-inset"
                    style={{
                      backgroundColor: isSelected
                        ? theme.bgStyle
                        : 'rgba(255,255,255,0.05)',
                      color: isSelected ? theme.accentHex : '#FFFFFF',
                      borderColor: 'rgba(255,255,255,0.08)',
                    }}
                  >
                    {getInitials(sig.fullName)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-medium text-white truncate">
                        {sig.fullName}
                      </span>
                      {sig.queueStatus === 'SYNCED_TO_CRM' && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#34D399]/[0.12] text-[#34D399]">
                          Synced
                        </span>
                      )}
                      {sig.queueStatus === 'APPROVED' && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#818CF8]/[0.16] text-[#818CF8]">
                          Queued
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] text-[#A1A1AA] truncate mt-0.5">
                      {sig.t1?.title ?? sig.t0?.title} ·{' '}
                      <span className="text-[#71717A]">
                        {sig.t1?.company_name ?? sig.t0?.company_name}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Transition Pill */}
                <div className="lg:col-span-4 flex items-center">
                  <SignalTransitionPill signal={sig} isActive={isSelected} />
                </div>

                {/* Signal Badge */}
                <div className="lg:col-span-2 flex items-center">
                  <SignalBadge type={sig.signalType} compact glow={isSelected} />
                </div>

                {/* Deal Value & Chevron */}
                <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-3">
                  <div className="text-left lg:text-right">
                    <p
                      className={`tabular-mono text-[14px] font-medium ${
                        sig.dealValueAtStake > 0 ? 'text-white' : 'text-[#71717A]'
                      }`}
                    >
                      {sig.dealValueAtStake > 0
                        ? formatCurrency(sig.dealValueAtStake)
                        : '—'}
                    </p>
                    <p className="tabular-mono text-[11px] text-[#71717A]">
                      {sig.matchAnchor === 'linkedin_url'
                        ? 'LinkedIn match'
                        : sig.matchAnchor === 'fuzzy_name_domain'
                          ? `Fuzzy ${(sig.matchConfidence * 100).toFixed(0)}%`
                          : 'Unmatched T0'}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#71717A] group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Keyboard Hint */}
      <div className="flex items-center justify-center gap-5 pt-2 text-[11px] text-[#71717A]">
        <span>
          <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] font-mono text-[#A1A1AA] mr-1">
            J
          </kbd>
          /
          <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] font-mono text-[#A1A1AA] mx-1">
            K
          </kbd>
          Navigate rows
        </span>
        <span>
          <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] font-mono text-[#A1A1AA] mr-1">
            ⌘Enter
          </kbd>
          Approve in drawer
        </span>
        <span>
          <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] font-mono text-[#A1A1AA] mr-1">
            Esc
          </kbd>
          Close overlay
        </span>
      </div>
    </div>
  );
}

