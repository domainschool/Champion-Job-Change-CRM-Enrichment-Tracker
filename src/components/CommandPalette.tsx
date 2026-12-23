import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  BookOpen,
  GitCompareArrows,
  LayoutDashboard,
  ListChecks,
  Search,
  Upload,
} from 'lucide-react';
import { ActiveView, SignalEvent } from '../types/champion';
import { SignalBadge } from './SignalBadge';

interface CommandPaletteProps {
  isOpen: boolean;
  signals: SignalEvent[];
  onClose: () => void;
  onNavigate: (view: ActiveView) => void;
  onSelectSignal: (signal: SignalEvent) => void;
  onOpenUpload: () => void;
}

export function CommandPalette({
  isOpen,
  signals,
  onClose,
  onNavigate,
  onSelectSignal,
  onOpenUpload,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const matchingSignals = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return signals.slice(0, 5);
    return signals
      .filter((s) =>
        `${s.fullName} ${s.t0?.company_name ?? ''} ${s.t1?.company_name ?? ''} ${s.signalType}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6);
  }, [query, signals]);

  if (!isOpen) return null;

  const quickActions: Array<{
    label: string;
    icon: typeof LayoutDashboard;
    run: () => void;
  }> = [
    { label: 'Go to Overview', icon: LayoutDashboard, run: () => onNavigate('overview') },
    { label: 'Go to Signal Feed', icon: Activity, run: () => onNavigate('signals') },
    { label: 'Go to Action Queue', icon: ListChecks, run: () => onNavigate('queue') },
    { label: 'Go to Snapshot Diff Viewer', icon: GitCompareArrows, run: () => onNavigate('diff') },
    { label: 'Go to About & Learn (Slides)', icon: BookOpen, run: () => onNavigate('about') },
    { label: 'Upload Custom Snapshots', icon: Upload, run: onOpenUpload },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-xl glass-overlay rounded-2xl overflow-hidden animate-fade-up">
        {/* Search bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08]">
          <Search className="w-4 h-4 text-[#71717A] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a contact, company, or view..."
            className="flex-1 bg-transparent text-[14px] text-white placeholder:text-[#71717A] focus:outline-none"
          />
          <kbd className="px-2 py-0.5 rounded bg-white/[0.06] font-mono text-[10px] text-[#71717A]">
            Esc
          </kbd>
        </div>

        <div className="p-3 max-h-[60vh] overflow-y-auto space-y-4">
          {/* Signals */}
          <div>
            <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A]">
              Contacts & Signals
            </p>
            {matchingSignals.length === 0 ? (
              <p className="px-3 py-2 text-[13px] text-[#71717A]">No matching contacts.</p>
            ) : (
              <div className="space-y-1">
                {matchingSignals.map((sig) => (
                  <button
                    key={sig.id}
                    type="button"
                    onClick={() => {
                      onSelectSignal(sig);
                      onClose();
                    }}
                    className="w-full px-3 py-2.5 rounded-xl hover:bg-white/[0.07] flex items-center justify-between gap-3 text-left transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-white truncate">
                        {sig.fullName}
                      </p>
                      <p className="tabular-mono text-[11px] text-[#71717A] truncate">
                        {sig.t0?.company_domain ?? 'new'} →{' '}
                        {sig.t1?.company_domain ?? 'missing'}
                      </p>
                    </div>
                    <SignalBadge type={sig.signalType} compact />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div>
            <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A]">
              Workspace Actions
            </p>
            <div className="space-y-1">
              {quickActions.map(({ label, icon: Icon, run }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    run();
                    onClose();
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-white/[0.07] flex items-center gap-3 text-[13px] text-[#D4D4D8] hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4 text-[#818CF8]" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

