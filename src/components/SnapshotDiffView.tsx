import { useState } from 'react';
import { ArrowRight, Code2, Link2 } from 'lucide-react';
import { SignalEvent, SnapshotWindowMeta } from '../types/champion';
import { SignalBadge } from './SignalBadge';

interface SnapshotDiffViewProps {
  signals: SignalEvent[];
  windowMeta: SnapshotWindowMeta;
  onSelectSignal: (signal: SignalEvent) => void;
}

export function SnapshotDiffView({
  signals,
  windowMeta,
  onSelectSignal,
}: SnapshotDiffViewProps) {
  const [selectedId, setSelectedId] = useState<string>(signals[0]?.id ?? '');
  const [showRawJson, setShowRawJson] = useState(false);

  const active = signals.find((s) => s.id === selectedId) ?? signals[0];

  if (!active) return null;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 animate-fade-up">
      {/* Left Selector Rail */}
      <div className="xl:col-span-4 glass-panel rounded-2xl p-4 space-y-1.5 max-h-[calc(100vh-150px)] overflow-y-auto">
        <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A]">
          All Diffed Records ({signals.length})
        </p>
        {signals.map((sig) => {
          const isActive = sig.id === active.id;
          return (
            <button
              key={sig.id}
              type="button"
              onClick={() => setSelectedId(sig.id)}
              className={`w-full text-left px-3.5 py-3 rounded-xl transition-all flex items-center justify-between gap-2 ${
                isActive
                  ? 'bg-white/[0.09] text-white ring-1 ring-inset ring-white/[0.14]'
                  : 'text-[#A1A1AA] hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <div className="min-w-0">
                <p className="text-[13px] font-medium truncate">{sig.fullName}</p>
                <p className="tabular-mono text-[11px] text-[#71717A] truncate">
                  {sig.deltas.length} field{sig.deltas.length === 1 ? '' : 's'} changed
                </p>
              </div>
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{
                  backgroundColor:
                    sig.signalType === 'CHAMPION_JOB_CHANGE'
                      ? '#34D399'
                      : sig.signalType === 'INTERNAL_PROMOTION'
                        ? '#38BDF8'
                        : sig.signalType === 'DOMAIN_REBRAND'
                          ? '#FBBF24'
                          : sig.signalType === 'CONTACT_DECAY'
                            ? '#FB7185'
                            : '#52525B',
                }}
              />
            </button>
          );
        })}
      </div>

      {/* Right Diff Inspector */}
      <div className="xl:col-span-8 glass-panel rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-[20px] font-medium tracking-[-0.025em] text-white">
              {active.fullName}
            </h2>
            <div className="flex items-center gap-2 flex-wrap">
              <SignalBadge type={active.signalType} glow />
              <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 bg-white/[0.04] ring-1 ring-inset ring-white/[0.08] tabular-mono text-[11px] text-[#D4D4D8]">
                <Link2 className="w-3 h-3 text-[#818CF8]" />
                {active.matchAnchor} ({(active.matchConfidence * 100).toFixed(0)}%)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowRawJson((prev) => !prev)}
              className="btn-glass px-3.5 py-2 text-[12px] inline-flex items-center gap-1.5"
            >
              <Code2 className="w-3.5 h-3.5" />
              {showRawJson ? 'Structured Diff' : 'Raw JSON'}
            </button>
            <button
              type="button"
              onClick={() => onSelectSignal(active)}
              className="btn-primary-pill px-4 py-2 text-[12px]"
            >
              Open Action Drawer
            </button>
          </div>
        </div>

        <p className="text-[13px] text-[#A1A1AA] leading-relaxed">{active.reason}</p>

        {showRawJson ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl p-4 bg-[#0A0A0A]/80 ring-1 ring-inset ring-white/[0.07] space-y-2 overflow-x-auto">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A]">
                {windowMeta.t0Label} (T0)
              </p>
              <pre className="tabular-mono text-[12px] text-[#A1A1AA] leading-relaxed">
                {JSON.stringify(active.t0, null, 2)}
              </pre>
            </div>
            <div className="rounded-xl p-4 bg-[#0A0A0A]/80 ring-1 ring-inset ring-white/[0.07] space-y-2 overflow-x-auto">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                {windowMeta.t1Label} (T1)
              </p>
              <pre className="tabular-mono text-[12px] text-[#D4D4D8] leading-relaxed">
                {JSON.stringify(active.t1, null, 2)}
              </pre>
            </div>
          </div>
        ) : active.deltas.length === 0 ? (
          <div className="rounded-xl p-8 bg-white/[0.02] ring-1 ring-inset ring-white/[0.06] text-center text-[13px] text-[#A1A1AA]">
            Zero field deltas between {windowMeta.t0Label} and {windowMeta.t1Label}. Record is stable.
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="hidden sm:grid grid-cols-12 px-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A]">
              <div className="col-span-3">Field</div>
              <div className="col-span-4">{windowMeta.t0Label}</div>
              <div className="col-span-1" />
              <div className="col-span-4">{windowMeta.t1Label}</div>
            </div>
            {active.deltas.map((d) => (
              <div
                key={d.field}
                className="rounded-xl px-4 py-3.5 bg-white/[0.03] ring-1 ring-inset ring-white/[0.06] grid grid-cols-1 sm:grid-cols-12 items-center gap-2"
              >
                <div className="sm:col-span-3 text-[12px] font-medium text-[#D4D4D8]">
                  {d.label}
                </div>
                <div className="sm:col-span-4 tabular-mono text-[12px] text-[#71717A] line-through break-all">
                  {d.before}
                </div>
                <div className="hidden sm:flex sm:col-span-1 justify-center">
                  <ArrowRight className="w-3.5 h-3.5 text-[#818CF8]" />
                </div>
                <div className="sm:col-span-4 tabular-mono text-[12px] text-white font-medium break-all">
                  {d.after}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

