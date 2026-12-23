import { useCallback, useMemo, useState } from 'react';
import { SNAPSHOT_T0, SNAPSHOT_T1 } from '../data/mockSnapshots';
import { runDiffEngine } from '../lib/diffEngine';
import {
  ContactRecord,
  OutreachDraft,
  OutreachTone,
  QueueStatus,
  SignalEvent,
  SnapshotWindowMeta,
} from '../types/champion';
import { generateLocalOutreachDraft } from '../lib/outreachTemplates';

export interface ToastMessage {
  id: string;
  title: string;
  tone: 'emerald' | 'rose' | 'indigo' | 'amber';
}

export function useChampionEngine() {
  const [t0Records, setT0Records] = useState<ContactRecord[]>(SNAPSHOT_T0);
  const [t1Records, setT1Records] = useState<ContactRecord[]>(SNAPSHOT_T1);
  const [windowMeta, setWindowMeta] = useState<SnapshotWindowMeta>({
    t0Label: 'Jan 2026',
    t1Label: 'Jul 2026',
    source: 'demo',
  });

  // Track per-signal workflow mutations keyed by signal.id
  const [statusMap, setStatusMap] = useState<Record<string, QueueStatus>>({});
  const [crmIdMap, setCrmIdMap] = useState<Record<string, string>>({});
  const [draftCache, setDraftCache] = useState<Record<string, OutreachDraft>>({});
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isEnriching, setIsEnriching] = useState(false);

  const pushToast = useCallback(
    (title: string, tone: ToastMessage['tone'] = 'emerald') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  const diffResult = useMemo(() => {
    const raw = runDiffEngine(t0Records, t1Records);
    const enrichedSignals: SignalEvent[] = raw.signals.map((sig) => ({
      ...sig,
      queueStatus: statusMap[sig.id] ?? sig.queueStatus,
      crmTaskId: crmIdMap[sig.id],
    }));
    return {
      signals: enrichedSignals,
      kpis: raw.kpis,
    };
  }, [t0Records, t1Records, statusMap, crmIdMap]);

  const updateSignalStatus = useCallback(
    (signalId: string, nextStatus: QueueStatus) => {
      setStatusMap((prev) => ({ ...prev, [signalId]: nextStatus }));
      if (nextStatus === 'SYNCED_TO_CRM') {
        const fakeId = `CRM-${Math.floor(100000 + Math.random() * 900000)}`;
        setCrmIdMap((prev) => ({ ...prev, [signalId]: prev[signalId] ?? fakeId }));
        pushToast('Synced task to Action Queue & CRM ledger', 'emerald');
      } else if (nextStatus === 'APPROVED') {
        pushToast('Approved and added to Action Queue', 'indigo');
      } else if (nextStatus === 'DISMISSED') {
        pushToast('Signal dismissed from active triage', 'amber');
      } else {
        pushToast('Moved back to Pending Review', 'indigo');
      }
    },
    [pushToast]
  );

  const getOrCreateDraft = useCallback(
    (signal: SignalEvent, tone: OutreachTone): OutreachDraft => {
      const key = `${signal.id}:${tone}`;
      return draftCache[key] ?? generateLocalOutreachDraft(signal, tone);
    },
    [draftCache]
  );

  const saveDraft = useCallback(
    (signalId: string, tone: OutreachTone, draft: OutreachDraft) => {
      const key = `${signalId}:${tone}`;
      setDraftCache((prev) => ({ ...prev, [key]: draft }));
    },
    []
  );

  const applyCustomSnapshots = useCallback(
    (
      nextT0: ContactRecord[],
      nextT1: ContactRecord[],
      t0Label: string,
      t1Label: string
    ) => {
      setT0Records(nextT0);
      setT1Records(nextT1);
      setWindowMeta({
        t0Label: t0Label.trim() || 'Snapshot T0',
        t1Label: t1Label.trim() || 'Snapshot T1',
        source: 'custom',
      });
      setStatusMap({});
      setCrmIdMap({});
      setDraftCache({});
      pushToast(`Re-ran diff engine on ${nextT0.length} → ${nextT1.length} records`, 'emerald');
    },
    [pushToast]
  );

  const resetToDemoSnapshots = useCallback(() => {
    setT0Records(SNAPSHOT_T0);
    setT1Records(SNAPSHOT_T1);
    setWindowMeta({
      t0Label: 'Jan 2026',
      t1Label: 'Jul 2026',
      source: 'demo',
    });
    setStatusMap({});
    setCrmIdMap({});
    setDraftCache({});
    pushToast('Restored default Jan → Jul 2026 demo snapshots', 'indigo');
  }, [pushToast]);

  const simulateEnrichmentPulse = useCallback(() => {
    if (isEnriching) return;
    setIsEnriching(true);
    pushToast('Verifying active signals & rebrand guards...', 'indigo');
    window.setTimeout(() => {
      setIsEnriching(false);
      pushToast(
        `Verified ${diffResult.kpis.totalContactsDiffed} records (${diffResult.kpis.domainRebrandsCaught} rebrand guarded)`,
        'emerald'
      );
    }, 1200);
  }, [diffResult.kpis.domainRebrandsCaught, diffResult.kpis.totalContactsDiffed, isEnriching, pushToast]);

  const pendingActionCount = useMemo(
    () =>
      diffResult.signals.filter(
        (s) => s.isActionable && s.queueStatus === 'PENDING_REVIEW'
      ).length,
    [diffResult.signals]
  );

  const approvedCount = useMemo(
    () => diffResult.signals.filter((s) => s.queueStatus === 'APPROVED').length,
    [diffResult.signals]
  );

  return {
    t0Records,
    t1Records,
    windowMeta,
    signals: diffResult.signals,
    kpis: diffResult.kpis,
    pendingActionCount,
    approvedCount,
    toasts,
    isEnriching,
    updateSignalStatus,
    getOrCreateDraft,
    saveDraft,
    applyCustomSnapshots,
    resetToDemoSnapshots,
    simulateEnrichmentPulse,
    pushToast,
  };
}

