import { ArrowRight, CheckCircle2, Clock, Download, Send } from 'lucide-react';
import { exportQueueToCsv, formatCurrency } from '../lib/outreachTemplates';
import { QueueStatus, SignalEvent } from '../types/champion';
import { SignalBadge } from './SignalBadge';

interface ActionQueueViewProps {
  signals: SignalEvent[];
  onSelectSignal: (signal: SignalEvent) => void;
  onUpdateStatus: (signalId: string, status: QueueStatus) => void;
  onExportToast: (message: string) => void;
}

const LANES: Array<{
  status: QueueStatus;
  title: string;
  subtitle: string;
  icon: typeof Clock;
  accentClass: string;
}> = [
  {
    status: 'PENDING_REVIEW',
    title: 'Pending Review',
    subtitle: 'Awaiting rep approval',
    icon: Clock,
    accentClass: 'text-[#FBBF24]',
  },
  {
    status: 'APPROVED',
    title: 'Approved',
    subtitle: 'Ready for CRM sync / CSV',
    icon: CheckCircle2,
    accentClass: 'text-[#818CF8]',
  },
  {
    status: 'SYNCED_TO_CRM',
    title: 'Synced to CRM',
    subtitle: 'Task logged with ID',
    icon: Send,
    accentClass: 'text-[#34D399]',
  },
];

export function ActionQueueView({
  signals,
  onSelectSignal,
  onUpdateStatus,
  onExportToast,
}: ActionQueueViewProps) {
  const actionableSignals = signals.filter(
    (s) => s.isActionable && s.queueStatus !== 'DISMISSED'
  );
  const exportable = actionableSignals.filter(
    (s) => s.queueStatus === 'APPROVED' || s.queueStatus === 'SYNCED_TO_CRM'
  );

  const handleExport = () => {
    const target = exportable.length > 0 ? exportable : actionableSignals;
    exportQueueToCsv(target);
    onExportToast(
      `Exported ${target.length} ${exportable.length > 0 ? 'approved' : 'actionable'} records to CSV`
    );
  };

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[14px] text-[#A1A1AA]">
          Triage signals left-to-right from detection to approved CRM outreach tasks.
        </p>
        <button
          type="button"
          onClick={handleExport}
          className="btn-primary-pill px-5 py-2.5 text-[13px] inline-flex items-center justify-center gap-2 shrink-0"
        >
          <Download className="w-4 h-4" />
          Export CRM-Ready CSV
          {exportable.length > 0 && (
            <span className="tabular-mono text-[11px] opacity-70">
              ({exportable.length})
            </span>
          )}
        </button>
      </div>

      {/* Kanban Lanes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {LANES.map(({ status, title, subtitle, icon: Icon, accentClass }) => {
          const items = actionableSignals.filter((s) => s.queueStatus === status);

          return (
            <div key={status} className="glass-panel rounded-2xl p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${accentClass}`} />
                    <h2 className="text-[15px] font-medium text-white">{title}</h2>
                  </div>
                  <p className="text-[12px] text-[#71717A]">{subtitle}</p>
                </div>
                <span className="tabular-mono text-[12px] px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[#D4D4D8]">
                  {items.length}
                </span>
              </div>

              {items.length === 0 ? (
                <div className="rounded-xl p-6 text-center bg-white/[0.02] ring-1 ring-inset ring-white/[0.05] text-[12px] text-[#71717A]">
                  No signals in {title.toLowerCase()} yet.
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((sig) => (
                    <div
                      key={sig.id}
                      className="rounded-xl p-4 bg-white/[0.03] hover:bg-white/[0.06] ring-1 ring-inset ring-white/[0.07] transition-all space-y-3.5"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectSignal(sig)}
                        className="w-full text-left space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[14px] font-medium text-white leading-snug">
                            {sig.fullName}
                          </p>
                          {sig.dealValueAtStake > 0 && (
                            <span className="tabular-mono text-[12px] text-[#D4D4D8] shrink-0">
                              {formatCurrency(sig.dealValueAtStake)}
                            </span>
                          )}
                        </div>
                        <SignalBadge type={sig.signalType} compact />
                        <p className="tabular-mono text-[11px] text-[#71717A] truncate">
                          {sig.t0?.company_domain ?? 'new'} →{' '}
                          {sig.t1?.company_domain ?? 'missing'}
                        </p>
                        {sig.crmTaskId && (
                          <p className="tabular-mono text-[11px] text-[#34D399]">
                            Task ID: {sig.crmTaskId}
                          </p>
                        )}
                      </button>

                      <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                        {status === 'PENDING_REVIEW' && (
                          <>
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(sig.id, 'DISMISSED')}
                              className="text-[11px] text-[#71717A] hover:text-[#FB7185] transition-colors"
                            >
                              Dismiss
                            </button>
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(sig.id, 'APPROVED')}
                              className="btn-glass px-3 py-1.5 text-[11px] font-medium inline-flex items-center gap-1"
                            >
                              Approve
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </>
                        )}

                        {status === 'APPROVED' && (
                          <>
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(sig.id, 'PENDING_REVIEW')}
                              className="text-[11px] text-[#71717A] hover:text-white transition-colors"
                            >
                              Back
                            </button>
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(sig.id, 'SYNCED_TO_CRM')}
                              className="btn-primary-pill px-3.5 py-1.5 text-[11px] inline-flex items-center gap-1"
                            >
                              Mark Synced
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </>
                        )}

                        {status === 'SYNCED_TO_CRM' && (
                          <button
                            type="button"
                            onClick={() => onSelectSignal(sig)}
                            className="text-[11px] text-[#A1A1AA] hover:text-white transition-colors ml-auto"
                          >
                            View Draft →
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

