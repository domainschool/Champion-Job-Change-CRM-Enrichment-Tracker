import {
  ArrowRight,
  Calendar,
  Menu,
  Radar,
  Search,
  Upload,
} from 'lucide-react';
import { ActiveView, SnapshotWindowMeta } from '../types/champion';

interface TopHeaderProps {
  activeView: ActiveView;
  windowMeta: SnapshotWindowMeta;
  totalContactsDiffed: number;
  isEnriching: boolean;
  onOpenUpload: () => void;
  onOpenCommandPalette: () => void;
  onRunVerification: () => void;
  onOpenMobileMenu: () => void;
}

const VIEW_TITLES: Record<ActiveView, string> = {
  overview: 'Overview',
  signals: 'Signal Feed',
  queue: 'Action Queue',
  diff: 'Snapshot Diff',
  about: 'About & Learn',
};

export function TopHeader({
  activeView,
  windowMeta,
  totalContactsDiffed,
  isEnriching,
  onOpenUpload,
  onOpenCommandPalette,
  onRunVerification,
  onOpenMobileMenu,
}: TopHeaderProps) {
  return (
    <header className="sticky top-0 z-20 h-[72px] px-4 sm:px-8 flex items-center justify-between gap-4 bg-[#0A0A0A]/65 backdrop-blur-xl border-b border-white/[0.06]">
      {/* Left: Mobile toggle + Page Title + Snapshot Window Bar */}
      <div className="flex items-center gap-4 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl bg-white/[0.04] ring-1 ring-inset ring-white/[0.08] text-[#D4D4D8] hover:text-white"
          aria-label="Open navigation"
        >
          <Menu className="w-4 h-4" />
        </button>

        <h1 className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.03em] text-white whitespace-nowrap leading-none">
          {VIEW_TITLES[activeView]}
        </h1>

        {/* Signature Component C: Snapshot Comparison Window Bar */}
        <div className="hidden xl:flex items-center gap-2 rounded-full pl-3.5 pr-1.5 py-1 bg-white/[0.04] ring-1 ring-inset ring-white/[0.08]">
          <Calendar className="w-3.5 h-3.5 text-[#71717A]" />
          <span className="tabular-mono text-[12px] text-[#D4D4D8]">
            {windowMeta.t0Label}
          </span>
          <ArrowRight className="w-3 h-3 text-[#71717A]" />
          <span className="tabular-mono text-[12px] text-white font-medium">
            {windowMeta.t1Label}
          </span>
          <span className="mx-1 h-3.5 w-px bg-white/[0.10]" />
          <span className="inline-flex items-center gap-1.5 tabular-mono text-[11px] text-[#A1A1AA]">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isEnriching ? 'bg-[#818CF8] animate-pulse-soft' : 'bg-[#34D399]'
              }`}
            />
            {isEnriching
              ? `Verifying ${totalContactsDiffed}...`
              : `${totalContactsDiffed} Diffed`}
          </span>
          <button
            type="button"
            onClick={onOpenUpload}
            className="ml-1.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium text-[#D4D4D8] hover:text-white bg-white/[0.05] hover:bg-white/[0.10] transition-colors"
          >
            <Upload className="w-3 h-3" />
            Upload Snapshots
          </button>
        </div>
      </div>

      {/* Right: Cmd+K Search + Run Verification */}
      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 bg-white/[0.04] hover:bg-white/[0.08] ring-1 ring-inset ring-white/[0.08] text-[13px] text-[#A1A1AA] hover:text-white transition-all duration-150"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Search signals...</span>
          <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-white/[0.06] text-[10px] font-mono text-[#71717A]">
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          onClick={onOpenUpload}
          className="xl:hidden btn-glass p-2 sm:px-3.5 sm:py-2 text-[13px] inline-flex items-center gap-1.5"
          title="Upload Snapshots"
        >
          <Upload className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Upload</span>
        </button>

        <button
          type="button"
          onClick={onRunVerification}
          disabled={isEnriching}
          className="btn-glass px-4 py-2 text-[13px] font-medium inline-flex items-center gap-2 disabled:opacity-60"
        >
          <Radar
            className={`w-3.5 h-3.5 text-[#818CF8] ${isEnriching ? 'animate-spin' : ''}`}
          />
          <span className="hidden sm:inline">
            {isEnriching ? 'Verifying...' : 'Run Enrichment'}
          </span>
        </button>
      </div>
    </header>
  );
}

