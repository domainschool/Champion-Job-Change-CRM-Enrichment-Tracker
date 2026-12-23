import { ArrowRight, Equal } from 'lucide-react';
import { SignalEvent } from '../types/champion';

interface SignalTransitionPillProps {
  signal: SignalEvent;
  isActive?: boolean;
}

/**
 * Signature Component A from designer.md:
 * The Signal Transition Pill (T0 -> T1 Morph Badge).
 * Compresses two spreadsheet columns into one scannable glass capsule.
 */
export function SignalTransitionPill({ signal, isActive = false }: SignalTransitionPillProps) {
  const isChampion = signal.signalType === 'CHAMPION_JOB_CHANGE';
  const isPromotion = signal.signalType === 'INTERNAL_PROMOTION';
  const isRebrand = signal.signalType === 'DOMAIN_REBRAND';
  const isDecay = signal.signalType === 'CONTACT_DECAY';
  const isStable = signal.signalType === 'STABLE';

  const t0Value = isPromotion
    ? signal.t0?.seniority_tier ?? '—'
    : signal.t0?.company_domain ?? 'New';

  const t1Value = isDecay
    ? signal.t1
      ? 'BOUNCED'
      : 'MISSING'
    : isPromotion
      ? signal.t1?.seniority_tier ?? '—'
      : signal.t1?.company_domain ?? '—';

  const ringClass = isChampion
    ? isActive
      ? 'ring-[#34D399]/50'
      : 'ring-[#34D399]/25'
    : isDecay
      ? isActive
        ? 'ring-[#FB7185]/45'
        : 'ring-[#FB7185]/20'
      : isPromotion
        ? 'ring-[#38BDF8]/25'
        : isRebrand
          ? 'ring-[#FBBF24]/25'
          : 'ring-white/[0.07]';

  const glowStyle =
    isChampion && isActive
      ? '0 0 24px -6px rgba(52, 211, 153, 0.35)'
      : isChampion
        ? '0 0 18px -8px rgba(52, 211, 153, 0.22)'
        : isDecay && isActive
          ? '0 0 24px -6px rgba(251, 113, 133, 0.30)'
          : undefined;

  const arrowColor = isChampion
    ? 'text-[#34D399]'
    : isPromotion
      ? 'text-[#38BDF8]'
      : isRebrand
        ? 'text-[#FBBF24]'
        : isDecay
          ? 'text-[#FB7185]'
          : 'text-[#71717A]';

  const t1Color = isDecay
    ? 'text-[#FB7185]'
    : isStable
      ? 'text-[#A1A1AA]'
      : 'text-white';

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 bg-white/[0.04] hover:bg-white/[0.08] ring-1 ring-inset transition-all duration-200 max-w-full ${ringClass} ${
        isStable ? 'opacity-45' : ''
      }`}
      style={{ boxShadow: glowStyle }}
      title={`${t0Value} → ${t1Value}`}
    >
      <span
        className={`tabular-mono text-[12px] truncate max-w-[140px] ${
          isStable ? 'text-[#A1A1AA]' : 'text-[#71717A] line-through decoration-white/20'
        }`}
      >
        {t0Value}
      </span>

      {isStable ? (
        <Equal className="w-3 h-3 shrink-0 text-[#52525B]" />
      ) : (
        <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${arrowColor}`} />
      )}

      <span className={`tabular-mono text-[12px] font-medium truncate max-w-[155px] ${t1Color}`}>
        {t1Value}
      </span>
    </div>
  );
}

