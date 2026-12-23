import { useCallback, useMemo, useState } from 'react';
import { AboutView } from './components/AboutView';
import { ActionQueueView } from './components/ActionQueueView';
import { CommandPalette } from './components/CommandPalette';
import { DetailDrawer } from './components/DetailDrawer';
import { OverviewView } from './components/OverviewView';
import { Sidebar } from './components/Sidebar';
import {
  filterSignals,
  SignalFeedView,
  SignalFilterKey,
} from './components/SignalFeedView';
import { SnapshotDiffView } from './components/SnapshotDiffView';
import { ToastStack } from './components/ToastStack';
import { TopHeader } from './components/TopHeader';
import { UploadSnapshotsModal } from './components/UploadSnapshotsModal';
import { useChampionEngine } from './hooks/useChampionEngine';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { ActiveView, SignalEvent, WorkspaceRole } from './types/champion';

export default function App() {
  const engine = useChampionEngine();

  const [activeView, setActiveView] = useState<ActiveView>('overview');
  const [role, setRole] = useState<WorkspaceRole>('RevOps');
  const [signalFilter, setSignalFilter] = useState<SignalFilterKey>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSignalId, setSelectedSignalId] = useState<string | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const selectedSignal: SignalEvent | null = useMemo(
    () => engine.signals.find((s) => s.id === selectedSignalId) ?? null,
    [engine.signals, selectedSignalId]
  );

  const visibleFeedSignals = useMemo(
    () => filterSignals(engine.signals, signalFilter, searchQuery),
    [engine.signals, signalFilter, searchQuery]
  );

  const handleSelectSignal = useCallback((signal: SignalEvent) => {
    setSelectedSignalId(signal.id);
  }, []);

  const handleEscape = useCallback(() => {
    if (isPaletteOpen) {
      setIsPaletteOpen(false);
    } else if (isUploadOpen) {
      setIsUploadOpen(false);
    } else if (selectedSignalId) {
      setSelectedSignalId(null);
    } else if (mobileNavOpen) {
      setMobileNavOpen(false);
    }
  }, [isPaletteOpen, isUploadOpen, mobileNavOpen, selectedSignalId]);

  const handleNavigateList = useCallback(
    (direction: 'next' | 'prev') => {
      if (visibleFeedSignals.length === 0) return;
      const currentIdx = visibleFeedSignals.findIndex((s) => s.id === selectedSignalId);
      const nextIdx =
        direction === 'next'
          ? currentIdx < visibleFeedSignals.length - 1
            ? currentIdx + 1
            : 0
          : currentIdx > 0
            ? currentIdx - 1
            : visibleFeedSignals.length - 1;
      setSelectedSignalId(visibleFeedSignals[nextIdx].id);
    },
    [selectedSignalId, visibleFeedSignals]
  );

  const handleApproveActive = useCallback(() => {
    if (!selectedSignal) return;
    if (selectedSignal.queueStatus === 'SYNCED_TO_CRM') return;
    const nextStatus =
      selectedSignal.queueStatus === 'APPROVED' ? 'SYNCED_TO_CRM' : 'APPROVED';
    engine.updateSignalStatus(selectedSignal.id, nextStatus);
  }, [engine, selectedSignal]);

  useKeyboardShortcuts({
    onOpenCommandPalette: () => setIsPaletteOpen((prev) => !prev),
    onEscape: handleEscape,
    onNavigateList: handleNavigateList,
    onApproveActive: handleApproveActive,
    isDrawerOpen: selectedSignal !== null,
  });

  return (
    <div className="min-h-screen relative text-white">
      {/* Fixed Obsidian Atmospheric Gradient Canvas (Layer 0) */}
      <div className="obsidian-atmosphere" aria-hidden="true" />

      {/* Main Layout */}
      <div className="relative z-10 flex min-h-screen">
        <Sidebar
          activeView={activeView}
          onSelectView={setActiveView}
          totalSignalsCount={engine.signals.length}
          pendingActionCount={engine.pendingActionCount}
          role={role}
          onChangeRole={(nextRole) => {
            setRole(nextRole);
            engine.pushToast(`Switched workspace lens to ${nextRole}`, 'indigo');
          }}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <div className="flex-1 lg:pl-[260px] flex flex-col min-w-0">
          <TopHeader
            activeView={activeView}
            windowMeta={engine.windowMeta}
            totalContactsDiffed={engine.kpis.totalContactsDiffed}
            isEnriching={engine.isEnriching}
            onOpenUpload={() => setIsUploadOpen(true)}
            onOpenCommandPalette={() => setIsPaletteOpen(true)}
            onRunVerification={engine.simulateEnrichmentPulse}
            onOpenMobileMenu={() => setMobileNavOpen(true)}
          />

          <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 py-8">
            {activeView === 'overview' && (
              <OverviewView
                kpis={engine.kpis}
                signals={engine.signals}
                role={role}
                onSelectSignal={handleSelectSignal}
                onNavigate={setActiveView}
              />
            )}

            {activeView === 'signals' && (
              <SignalFeedView
                signals={engine.signals}
                filter={signalFilter}
                onChangeFilter={setSignalFilter}
                searchQuery={searchQuery}
                onChangeSearch={setSearchQuery}
                selectedSignalId={selectedSignalId}
                onSelectSignal={handleSelectSignal}
              />
            )}

            {activeView === 'queue' && (
              <ActionQueueView
                signals={engine.signals}
                onSelectSignal={handleSelectSignal}
                onUpdateStatus={engine.updateSignalStatus}
                onExportToast={(msg) => engine.pushToast(msg, 'emerald')}
              />
            )}

            {activeView === 'diff' && (
              <SnapshotDiffView
                signals={engine.signals}
                windowMeta={engine.windowMeta}
                onSelectSignal={handleSelectSignal}
              />
            )}

            {activeView === 'about' && (
              <AboutView
                onCopyToast={(msg) => engine.pushToast(msg, 'emerald')}
              />
            )}
          </main>
        </div>
      </div>

      {/* Dual-Action AI Re-Engagement Drawer */}
      <DetailDrawer
        signal={selectedSignal}
        windowMeta={engine.windowMeta}
        getOrCreateDraft={engine.getOrCreateDraft}
        onSaveDraft={engine.saveDraft}
        onUpdateStatus={engine.updateSignalStatus}
        onCopySuccess={(msg) => engine.pushToast(msg, 'emerald')}
        onClose={() => setSelectedSignalId(null)}
      />

      {/* Upload Custom Snapshots Modal */}
      <UploadSnapshotsModal
        isOpen={isUploadOpen}
        isCustomActive={engine.windowMeta.source === 'custom'}
        onClose={() => setIsUploadOpen(false)}
        onApply={engine.applyCustomSnapshots}
        onResetDemo={engine.resetToDemoSnapshots}
      />

      {/* Cmd+K Command Palette */}
      <CommandPalette
        isOpen={isPaletteOpen}
        signals={engine.signals}
        onClose={() => setIsPaletteOpen(false)}
        onNavigate={setActiveView}
        onSelectSignal={handleSelectSignal}
        onOpenUpload={() => setIsUploadOpen(true)}
      />

      {/* Toast Notifications */}
      <ToastStack toasts={engine.toasts} />
    </div>
  );
}

