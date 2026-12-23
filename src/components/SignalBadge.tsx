import {
  AlertTriangle,
  ArrowUpRight,
  Minus,
  ShieldCheck,
  Sparkles,
  UserMinus,
} from 'lucide-react';
import { SIGNAL_THEME } from '../lib/signalTheme';
import { SignalType } from '../types/champion';

interface SignalBadgeProps {
  type: SignalType;
  compact?: boolean;
  glow?: boolean;
}

export function SignalBadge({ type, compact = false, glow = false }: SignalBadgeProps) {
  const theme = SIGNAL_THEME[type];

  const renderIcon = () => {
    const cls = 'w-3.5 h-3.5 shrink-0';
    switch (type) {
      case 'CHAMPION_JOB_CHANGE':
        return <Sparkles className={cls} />;
      case 'INTERNAL_PROMOTION':
        return <ArrowUpRight className={cls} />;
      case 'DOMAIN_REBRAND':
        return <ShieldCheck className={cls} />;
      case 'CONTACT_DECAY':
        return <UserMinus className={cls} />;
      case 'NON_CHAMPION_MOVE':
        return <AlertTriangle className={cls} />;
      case 'STABLE':
        return <Minus className={cls} />;
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] ring-1 ring-inset whitespace-nowrap ${theme.textClass} ${theme.ringClass}`}
      style={{
        backgroundColor: theme.bgStyle,
        boxShadow: glow && theme.glowShadow !== 'none' ? theme.glowShadow : undefined,
      }}
    >
      {renderIcon()}
      <span>{compact ? theme.shortLabel : theme.label}</span>
    </span>
  );
}

