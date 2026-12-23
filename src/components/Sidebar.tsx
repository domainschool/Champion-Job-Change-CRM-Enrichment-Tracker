import {
  Activity,
  BookOpen,
  GitCompareArrows,
  LayoutDashboard,
  ListChecks,
  X,
} from 'lucide-react';
import { ActiveView, WorkspaceRole } from '../types/champion';

interface SidebarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  totalSignalsCount: number;
  pendingActionCount: number;
  role: WorkspaceRole;
  onChangeRole: (role: WorkspaceRole) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{
  id: ActiveView;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'signals', label: 'Signal Feed', icon: Activity },
  { id: 'queue', label: 'Action Queue', icon: ListChecks },
  { id: 'diff', label: 'Snapshot Diff', icon: GitCompareArrows },
  { id: 'about', label: 'About & Learn', icon: BookOpen },
];

const ROLES: WorkspaceRole[] = ['RevOps', 'AE', 'CSM'];

export function Sidebar({
  activeView,
  onSelectView,
  totalSignalsCount,
  pendingActionCount,
  role,
  onChangeRole,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const handleNav = (view: ActiveView) => {
    onSelectView(view);
    onCloseMobile();
  };

  const sidebarContent = (
    <aside className="w-[260px] h-full flex flex-col bg-white/[0.02] backdrop-blur-xl border-r border-white/[0.06] px-4 py-6">
      {/* Wordmark */}
      <div className="flex items-center justify-between px-3 mb-8">
        <button
          type="button"
          onClick={() => handleNav('overview')}
          className="flex items-center gap-2.5 text-left group"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-55" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#34D399]" />
          </span>
          <span className="text-[13px] font-semibold tracking-[-0.02em] text-white leading-snug">
            Champion Job-Change &amp; CRM Enrichment Tracker
          </span>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-full text-[#A1A1AA] hover:text-white hover:bg-white/[0.06]"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation */}
      <div className="px-3 mb-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A]">
          Signal Deck
        </p>
      </div>
      <nav className="space-y-1.5 flex-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeView === id;
          const badge =
            id === 'signals'
              ? totalSignalsCount
              : id === 'queue'
                ? pendingActionCount
                : null;

          return (
            <button
              key={id}
              type="button"
              onClick={() => handleNav(id)}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-[14px] transition-all duration-200 ${
                isActive
                  ? 'bg-[#818CF8]/[0.14] text-white font-medium ring-1 ring-inset ring-[#818CF8]/25'
                  : 'text-[#A1A1AA] hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-[#818CF8]' : 'text-[#71717A]'
                  }`}
                />
                <span>{label}</span>
              </span>
              {badge !== null && (
                <span
                  className={`tabular-mono text-[11px] px-2 py-0.5 rounded-full ${
                    id === 'queue' && badge > 0
                      ? 'bg-[#34D399]/[0.14] text-[#34D399] ring-1 ring-inset ring-[#34D399]/25'
                      : isActive
                        ? 'bg-white/[0.10] text-white'
                        : 'bg-white/[0.05] text-[#A1A1AA]'
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Role Switcher & Profile Footer */}
      <div className="pt-5 border-t border-white/[0.06] space-y-4">
        <div className="px-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A] mb-2.5">
            Workspace Lens
          </p>
          <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-white/[0.03] ring-1 ring-inset ring-white/[0.06]">
            {ROLES.map((r) => {
              const active = role === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => onChangeRole(r)}
                  className={`py-1.5 rounded-full text-[11px] font-semibold transition-all duration-150 ${
                    active
                      ? 'bg-white text-[#0A0A0A]'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-white/[0.03] ring-1 ring-inset ring-white/[0.06]">
          <div className="w-8 h-8 rounded-full bg-[#818CF8]/20 ring-1 ring-inset ring-[#818CF8]/30 flex items-center justify-center text-[11px] font-semibold text-[#818CF8] shrink-0">
            PR
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-medium text-white truncate">Revenue Team</p>
            <p className="text-[11px] text-[#71717A] truncate">MVP 1 · Local Mode</p>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop fixed rail */}
      <div className="hidden lg:block fixed inset-y-0 left-0 z-30 w-[260px]">
        {sidebarContent}
      </div>

      {/* Mobile slide-over rail */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full bg-[#0E0E10] shadow-overlay-depth">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}

