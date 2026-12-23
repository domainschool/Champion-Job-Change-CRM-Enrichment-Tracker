import { SignalType } from '../types/champion';

export interface SignalVisualMeta {
  label: string;
  shortLabel: string;
  textClass: string;
  bgStyle: string;
  ringClass: string;
  glowShadow: string;
  dotColor: string;
  accentHex: string;
}

export const SIGNAL_THEME: Record<SignalType, SignalVisualMeta> = {
  CHAMPION_JOB_CHANGE: {
    label: 'Tier-1 Champion Move',
    shortLabel: 'Champion Move',
    textClass: 'text-[#34D399]',
    bgStyle: 'rgba(52, 211, 153, 0.12)',
    ringClass: 'ring-[#34D399]/30',
    glowShadow: '0 0 32px -6px rgba(52, 211, 153, 0.35)',
    dotColor: '#34D399',
    accentHex: '#34D399',
  },
  INTERNAL_PROMOTION: {
    label: 'Internal Promotion',
    shortLabel: 'Promotion',
    textClass: 'text-[#38BDF8]',
    bgStyle: 'rgba(56, 189, 248, 0.12)',
    ringClass: 'ring-[#38BDF8]/30',
    glowShadow: '0 0 28px -6px rgba(56, 189, 248, 0.30)',
    dotColor: '#38BDF8',
    accentHex: '#38BDF8',
  },
  DOMAIN_REBRAND: {
    label: 'Domain Rebrand Guard',
    shortLabel: 'Rebrand Guard',
    textClass: 'text-[#FBBF24]',
    bgStyle: 'rgba(251, 191, 36, 0.10)',
    ringClass: 'ring-[#FBBF24]/25',
    glowShadow: '0 0 28px -6px rgba(251, 191, 36, 0.25)',
    dotColor: '#FBBF24',
    accentHex: '#FBBF24',
  },
  CONTACT_DECAY: {
    label: 'Stale / Bounced Decay',
    shortLabel: 'Decay / Risk',
    textClass: 'text-[#FB7185]',
    bgStyle: 'rgba(251, 113, 133, 0.12)',
    ringClass: 'ring-[#FB7185]/30',
    glowShadow: '0 0 32px -6px rgba(251, 113, 133, 0.35)',
    dotColor: '#FB7185',
    accentHex: '#FB7185',
  },
  NON_CHAMPION_MOVE: {
    label: 'Low-Priority Noise',
    shortLabel: 'Noise',
    textClass: 'text-[#A1A1AA]',
    bgStyle: 'rgba(255, 255, 255, 0.05)',
    ringClass: 'ring-white/[0.08]',
    glowShadow: 'none',
    dotColor: '#71717A',
    accentHex: '#A1A1AA',
  },
  STABLE: {
    label: 'Stable',
    shortLabel: 'Stable',
    textClass: 'text-[#A1A1AA]',
    bgStyle: 'rgba(255, 255, 255, 0.04)',
    ringClass: 'ring-white/[0.06]',
    glowShadow: 'none',
    dotColor: '#52525B',
    accentHex: '#A1A1AA',
  },
};

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return (parts[0]?.slice(0, 2) ?? 'CP').toUpperCase();
  return `${parts[0]?.[0] ?? ''}${parts[parts.length - 1]?.[0] ?? ''}`.toUpperCase();
}

