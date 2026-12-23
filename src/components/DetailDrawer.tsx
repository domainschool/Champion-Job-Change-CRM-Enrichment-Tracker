import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Link2,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { formatCurrency } from '../lib/outreachTemplates';
import { getInitials } from '../lib/signalTheme';
import {
  OutreachDraft,
  OutreachTone,
  QueueStatus,
  SignalEvent,
  SnapshotWindowMeta,
} from '../types/champion';
import { SignalBadge } from './SignalBadge';

interface DetailDrawerProps {
  signal: SignalEvent | null;
  windowMeta: SnapshotWindowMeta;
  getOrCreateDraft: (signal: SignalEvent, tone: OutreachTone) => OutreachDraft;
  onSaveDraft: (signalId: string, tone: OutreachTone, draft: OutreachDraft) => void;
  onUpdateStatus: (signalId: string, status: QueueStatus) => void;
  onCopySuccess: (message: string) => void;
  onClose: () => void;
}

const TONES: OutreachTone[] = ['Warm & Casual', 'Executive', 'Value-First'];

/**
 * Signature Component B from designer.md:
 * The Dual-Action AI Re-Engagement Drawer.
 */
export function DetailDrawer({
  signal,
  windowMeta,
  getOrCreateDraft,
  onSaveDraft,
  onUpdateStatus,
  onCopySuccess,
  onClose,
}: DetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<'ae' | 'csm'>('ae');
  const [tone, setTone] = useState<OutreachTone>('Warm & Casual');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveTab(signal?.signalType === 'CONTACT_DECAY' ? 'csm' : 'ae');
    setCopied(false);
  }, [signal?.id, signal?.signalType]);

  if (!signal) return null;

  const draft = getOrCreateDraft(signal, tone);

  const handleCopy = async () => {
    const text =
      activeTab === 'ae'
        ? `Subject: ${draft.aeSubject}\n\n${draft.aeBody}`
        : `Subject: ${draft.csmSubject}\n\n${draft.csmAlert}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored in restricted clipboard environments
    }
    setCopied(true);
    onCopySuccess(`Copied ${activeTab === 'ae' ? 'AE Warm Draft' : 'CSM Churn Alert'} to clipboard`);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleDraftChange = (field: 'aeBody' | 'csmAlert', value: string) => {
    onSaveDraft(signal.id, tone, {
      ...draft,
      [field]: value,
    });
  };

  const nextPrimaryStatus: QueueStatus =
    signal.queueStatus === 'APPROVED' ? 'SYNCED_TO_CRM' : 'APPROVED';
  const primaryLabel =
    signal.queueStatus === 'SYNCED_TO_CRM'
      ? 'Synced to CRM'
      : signal.queueStatus === 'APPROVED'
        ? 'Sync to CRM'
        : 'Approve & Sync';

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Blurred backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Right-edge floating glass panel */}
      <aside
        className="relative z-10 w-full max-w-[600px] h-full glass-overlay flex flex-col animate-drawer-in"
        aria-label="Signal detail drawer"
      >
        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* 1. Header Strip */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4 min-w-0">
              <div className="w-12 h-12 rounded-full bg-white/[0.06] ring-1 ring-inset ring-white/[0.12] flex items-center justify-center text-[14px] font-semibold text-white shrink-0">
                {getInitials(signal.fullName)}
              </div>
              <div className="min-w-0 space-y-2">
                <h2 className="text-[20px] font-medium tracking-[-0.025em] text-white leading-tight truncate">
                  {signal.fullName}
                </h2>
                <div className="flex items-center gap-2 flex-wrap">
                  <SignalBadge type={signal.signalType} compact glow />
                  {signal.dealValueAtStake > 0 && (
                    <span className="tabular-mono text-[12px] px-2.5 py-1 rounded-full bg-white/[0.05] text-white ring-1 ring-inset ring-white/[0.08]">
                      {formatCurrency(signal.dealValueAtStake)} at stake
                    </span>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.10] text-[#A1A1AA] hover:text-white transition-colors shrink-0"
              aria-label="Close drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Match reasoning */}
          <div className="rounded-xl px-4 py-3 bg-white/[0.03] ring-1 ring-inset ring-white/[0.06] flex items-start gap-3">
            <Link2 className="w-4 h-4 text-[#818CF8] shrink-0 mt-0.5" />
            <div className="space-y-0.5 text-[12px] leading-relaxed">
              <p className="text-[#D4D4D8]">{signal.reason}</p>
              <p className="tabular-mono text-[11px] text-[#71717A]">
                Entity anchor: {signal.matchAnchor} · Confidence{' '}
                {(signal.matchConfidence * 100).toFixed(0)}%
              </p>
            </div>
          </div>

          {/* 2. Side-by-Side T0 vs T1 Snapshot Card */}
          <div className="rounded-2xl p-5 bg-white/[0.03] ring-1 ring-inset ring-white/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-0">
            {/* T0 Column */}
            <div className="sm:pr-5 sm:border-r sm:border-white/[0.08] space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A]">
                Before · {windowMeta.t0Label}
              </p>
              {signal.t0 ? (
                <div className="space-y-2 text-[13px]">
                  <p className="text-[#D4D4D8] font-medium">{signal.t0.title}</p>
                  <p className="text-[#A1A1AA]">{signal.t0.company_name}</p>
                  <p className="tabular-mono text-[12px] text-[#71717A] break-all">
                    {signal.t0.company_domain}
                  </p>
                  <p className="tabular-mono text-[11px] text-[#71717A] break-all">
                    {signal.t0.email}
                  </p>
                  <div className="pt-1 flex items-center gap-2 text-[11px] text-[#71717A]">
                    <span>{signal.t0.account_status}</span>
                    <span>·</span>
                    <span>{signal.t0.last_opportunity_stage}</span>
                  </div>
                </div>
              ) : (
                <p className="text-[13px] text-[#71717A] italic">Not present in T0</p>
              )}
            </div>

            {/* T1 Column */}
            <div className="sm:pl-5 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                After · {windowMeta.t1Label}
              </p>
              {signal.t1 ? (
                <div className="space-y-2 text-[13px]">
                  <p className="text-white font-medium">{signal.t1.title}</p>
                  <p className="text-[#D4D4D8]">{signal.t1.company_name}</p>
                  <p
                    className={`tabular-mono text-[12px] break-all ${
                      signal.signalType === 'CHAMPION_JOB_CHANGE'
                        ? 'text-[#34D399]'
                        : signal.signalType === 'DOMAIN_REBRAND'
                          ? 'text-[#FBBF24]'
                          : 'text-[#D4D4D8]'
                    }`}
                  >
                    {signal.t1.company_domain}
                  </p>
                  <p
                    className={`tabular-mono text-[11px] break-all ${
                      signal.signalType === 'CONTACT_DECAY'
                        ? 'text-[#FB7185]'
                        : 'text-[#A1A1AA]'
                    }`}
                  >
                    {signal.t1.email}
                  </p>
                  <div className="pt-1 flex items-center gap-2 text-[11px] text-[#A1A1AA]">
                    <span>{signal.t1.account_status}</span>
                    <span>·</span>
                    <span>Owner: {signal.t1.account_owner}</span>
                  </div>
                </div>
              ) : (
                <p className="text-[13px] text-[#FB7185] font-medium">
                  Missing in T1 (Likely departed / decayed)
                </p>
              )}
            </div>
          </div>

          {/* 3. Segmented Glass Tab Bar */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-white/[0.04] ring-1 ring-inset ring-white/[0.07]">
              <button
                type="button"
                onClick={() => setActiveTab('ae')}
                className={`py-2 px-4 rounded-full text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-all duration-150 ${
                  activeTab === 'ae'
                    ? 'bg-[#34D399]/[0.16] text-[#34D399] ring-1 ring-inset ring-[#34D399]/30'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                AE Warm Outreach
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('csm')}
                className={`py-2 px-4 rounded-full text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-all duration-150 ${
                  activeTab === 'csm'
                    ? 'bg-[#FB7185]/[0.16] text-[#FB7185] ring-1 ring-inset ring-[#FB7185]/30'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                CSM Churn Alert
              </button>
            </div>

            {/* 4. Tone Pill Selector + Live Editable Draft Canvas */}
            {activeTab === 'ae' && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A] mr-1">
                  Tone
                </span>
                {TONES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTone(t)}
                    className={`rounded-full px-3 py-1 text-[12px] transition-all ${
                      tone === t
                        ? 'bg-[#818CF8]/[0.18] text-white ring-1 ring-inset ring-[#818CF8]/40'
                        : 'bg-white/[0.03] text-[#A1A1AA] hover:text-white ring-1 ring-inset ring-white/[0.06]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="text-[#71717A]">Subject:</span>
                <span className="text-[#D4D4D8] font-medium truncate flex-1">
                  {activeTab === 'ae' ? draft.aeSubject : draft.csmSubject}
                </span>
              </div>

              <textarea
                value={activeTab === 'ae' ? draft.aeBody : draft.csmAlert}
                onChange={(e) =>
                  handleDraftChange(
                    activeTab === 'ae' ? 'aeBody' : 'csmAlert',
                    e.target.value
                  )
                }
                rows={9}
                className="w-full rounded-2xl p-5 bg-white/[0.03] text-[14px] text-[#D4D4D8] leading-[1.6] ring-1 ring-inset ring-white/[0.08] focus:outline-none focus:ring-[#818CF8]/45 focus:bg-white/[0.05] resize-none transition-all"
              />

              <p className="text-[12px] text-[#71717A] leading-relaxed">
                <span className="text-[#818CF8] font-medium">Strategy:</span>{' '}
                {draft.reasoning}
              </p>

              {activeTab === 'ae' && (
                <div className="rounded-xl p-4 bg-white/[0.02] ring-1 ring-inset ring-white/[0.06] space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A]">
                    LinkedIn DM Variant (&lt;300 chars)
                  </p>
                  <p className="text-[13px] text-[#D4D4D8] leading-relaxed">
                    {draft.linkedinDm}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 5. Sticky Footer Bar */}
        <footer className="px-6 sm:px-8 py-5 border-t border-white/[0.08] bg-[#0E0E10]/90 backdrop-blur-xl flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onUpdateStatus(signal.id, 'DISMISSED');
              onClose();
            }}
            className="text-[13px] text-[#71717A] hover:text-[#FB7185] transition-colors px-2 py-2"
          >
            Dismiss
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="btn-glass px-4 py-2.5 text-[13px] inline-flex items-center gap-2"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#34D399]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copied ? 'Copied' : 'Copy Draft'}
            </button>

            <button
              type="button"
              onClick={() => onUpdateStatus(signal.id, nextPrimaryStatus)}
              disabled={signal.queueStatus === 'SYNCED_TO_CRM'}
              className="btn-primary-pill px-5 py-2.5 text-[13px] inline-flex items-center gap-2 disabled:opacity-60"
            >
              <Check className="w-3.5 h-3.5" />
              {primaryLabel}
            </button>
          </div>
        </footer>
      </aside>
    </div>
  );
}

