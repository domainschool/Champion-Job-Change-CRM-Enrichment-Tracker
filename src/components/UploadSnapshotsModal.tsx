import { ChangeEvent, useState } from 'react';
import { AlertCircle, RotateCcw, Upload, X } from 'lucide-react';
import { parseSnapshotInput } from '../lib/snapshotParser';
import { ContactRecord } from '../types/champion';

interface UploadSnapshotsModalProps {
  isOpen: boolean;
  isCustomActive: boolean;
  onClose: () => void;
  onApply: (
    t0: ContactRecord[],
    t1: ContactRecord[],
    t0Label: string,
    t1Label: string
  ) => void;
  onResetDemo: () => void;
}

export function UploadSnapshotsModal({
  isOpen,
  isCustomActive,
  onClose,
  onApply,
  onResetDemo,
}: UploadSnapshotsModalProps) {
  const [t0Label, setT0Label] = useState('Custom T0');
  const [t1Label, setT1Label] = useState('Custom T1');
  const [t0Text, setT0Text] = useState('');
  const [t1Text, setT1Text] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFile = (
    event: ChangeEvent<HTMLInputElement>,
    setter: (value: string) => void
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setter(typeof reader.result === 'string' ? reader.result : '');
      setError(null);
    };
    reader.readAsText(file);
  };

  const handleRunDiff = () => {
    try {
      const parsedT0 = parseSnapshotInput(t0Text, 'T0');
      const parsedT1 = parseSnapshotInput(t1Text, 'T1');
      setError(null);
      onApply(parsedT0, parsedT1, t0Label, t1Label);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to parse snapshots.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-3xl glass-overlay rounded-2xl p-6 sm:p-8 space-y-6 animate-fade-up max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-[20px] font-medium tracking-[-0.025em] text-white">
              Run Custom Snapshot Diff
            </h2>
            <p className="text-[13px] text-[#A1A1AA]">
              Upload or paste JSON/CSV snapshots for T0 and T1. All parsing runs locally in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.10] text-[#A1A1AA] hover:text-white"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* T0 Input */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={t0Label}
                onChange={(e) => setT0Label(e.target.value)}
                className="bg-transparent text-[12px] font-semibold uppercase tracking-[0.08em] text-[#A1A1AA] focus:outline-none focus:text-white"
              />
              <label className="cursor-pointer inline-flex items-center gap-1.5 text-[11px] text-[#818CF8] hover:text-white transition-colors">
                <Upload className="w-3 h-3" />
                Load file
                <input
                  type="file"
                  accept=".json,.csv"
                  className="hidden"
                  onChange={(e) => handleFile(e, setT0Text)}
                />
              </label>
            </div>
            <textarea
              value={t0Text}
              onChange={(e) => setT0Text(e.target.value)}
              rows={9}
              placeholder='[{"contact_id":"1","full_name":"Alex Rivera","email":"alex@old.io","linkedin_url":"linkedin.com/in/alex","company_name":"Old Corp","company_domain":"old.io","title":"Director","seniority_tier":"Director","account_status":"Customer","is_champion":true,"deal_value_at_stake":90000,"last_opportunity_stage":"Closed-Won","account_owner":"Sam"}]'
              className="w-full rounded-xl p-4 bg-white/[0.03] tabular-mono text-[11px] text-[#D4D4D8] placeholder:text-[#52525B] ring-1 ring-inset ring-white/[0.08] focus:outline-none focus:ring-[#818CF8]/45 resize-none"
            />
          </div>

          {/* T1 Input */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={t1Label}
                onChange={(e) => setT1Label(e.target.value)}
                className="bg-transparent text-[12px] font-semibold uppercase tracking-[0.08em] text-white focus:outline-none"
              />
              <label className="cursor-pointer inline-flex items-center gap-1.5 text-[11px] text-[#818CF8] hover:text-white transition-colors">
                <Upload className="w-3 h-3" />
                Load file
                <input
                  type="file"
                  accept=".json,.csv"
                  className="hidden"
                  onChange={(e) => handleFile(e, setT1Text)}
                />
              </label>
            </div>
            <textarea
              value={t1Text}
              onChange={(e) => setT1Text(e.target.value)}
              rows={9}
              placeholder="Paste T1 JSON array or CSV rows..."
              className="w-full rounded-xl p-4 bg-white/[0.03] tabular-mono text-[11px] text-[#D4D4D8] placeholder:text-[#52525B] ring-1 ring-inset ring-white/[0.08] focus:outline-none focus:ring-[#818CF8]/45 resize-none"
            />
          </div>
        </div>

        {error && (
          <div className="rounded-xl px-4 py-3 bg-[#FB7185]/[0.12] ring-1 ring-inset ring-[#FB7185]/30 flex items-center gap-2.5 text-[13px] text-[#FB7185]">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.06]">
          <button
            type="button"
            onClick={() => {
              onResetDemo();
              onClose();
            }}
            className={`btn-glass px-4 py-2 text-[13px] inline-flex items-center gap-2 ${
              isCustomActive ? 'opacity-100' : 'opacity-70'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to Demo Snapshots
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[13px] text-[#A1A1AA] hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleRunDiff}
              className="btn-primary-pill px-5 py-2.5 text-[13px]"
            >
              Run Diff Engine
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

