import {
  ContactRecord,
  DashboardKPIs,
  DiffResult,
  FieldDelta,
  MatchAnchor,
  SeniorityTier,
  SignalEvent,
  SignalPriority,
  SignalType,
} from '../types/champion';

const SENIORITY_RANK: Record<SeniorityTier, number> = {
  Intern: 1,
  IC: 2,
  Manager: 3,
  Director: 4,
  VP: 5,
  'C-Level': 6,
};

/**
 * Normalizes a LinkedIn URL so variations (http vs https, www, trailing slash,
 * query params) resolve to the exact same primary identity anchor.
 */
export function normalizeLinkedInUrl(raw: string): string {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return '';
  try {
    const withProto = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProto);
    const host = parsed.hostname.replace(/^www\./, '');
    const path = parsed.pathname.replace(/\/+$/, '');
    return `${host}${path}`;
  } catch {
    return trimmed
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .split('?')[0]
      .replace(/\/+$/, '');
  }
}

export function normalizeDomain(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/.*$/, '');
}

/**
 * Extracts the root brand token from a company domain (e.g. "cloudify-global.com" -> "cloudify").
 */
function extractRootToken(domain: string): string {
  const cleaned = normalizeDomain(domain).split('.')[0] ?? '';
  return cleaned.split(/[-_]/)[0] ?? cleaned;
}

/**
 * Computes normalized Levenshtein similarity between 0 and 1.
 */
function stringSimilarity(a: string, b: string): number {
  const left = a.trim().toLowerCase();
  const right = b.trim().toLowerCase();
  if (left === right) return 1;
  if (!left || !right) return 0;

  const matrix: number[][] = Array.from({ length: left.length + 1 }, () =>
    new Array<number>(right.length + 1).fill(0)
  );

  for (let i = 0; i <= left.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= right.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= left.length; i++) {
    for (let j = 1; j <= right.length; j++) {
      const cost = left[i - 1] === right[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  const distance = matrix[left.length][right.length];
  return 1 - distance / Math.max(left.length, right.length);
}

function isEmailInvalid(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return true;
  if (
    normalized.startsWith('bounced::') ||
    normalized.includes('invalid') ||
    normalized.includes('stale')
  ) {
    return true;
  }
  return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
}

function isDomainRebrand(t0: ContactRecord, t1: ContactRecord): boolean {
  const d0 = normalizeDomain(t0.company_domain);
  const d1 = normalizeDomain(t1.company_domain);
  if (d0 === d1) return false;

  const root0 = extractRootToken(d0);
  const root1 = extractRootToken(d1);
  const sameRoot =
    root0.length >= 4 &&
    root1.length >= 4 &&
    (root0 === root1 || d1.startsWith(root0) || d0.startsWith(root1));

  const name0 = t0.company_name.trim().toLowerCase().split(/\s+/)[0] ?? '';
  const name1 = t1.company_name.trim().toLowerCase().split(/\s+/)[0] ?? '';
  const companyOverlap = name0.length >= 4 && name0 === name1;

  const exactTitleContinuity =
    t0.title.trim().toLowerCase() === t1.title.trim().toLowerCase() &&
    t0.seniority_tier === t1.seniority_tier;

  return (sameRoot || companyOverlap) && exactTitleContinuity;
}

function computeDeltas(t0: ContactRecord, t1: ContactRecord): FieldDelta[] {
  const watched: Array<{ field: keyof ContactRecord; label: string }> = [
    { field: 'company_name', label: 'Company' },
    { field: 'company_domain', label: 'Domain' },
    { field: 'title', label: 'Title' },
    { field: 'seniority_tier', label: 'Seniority' },
    { field: 'email', label: 'Email' },
    { field: 'account_status', label: 'Account Status' },
    { field: 'account_owner', label: 'Account Owner' },
    { field: 'deal_value_at_stake', label: 'Deal Value' },
  ];

  return watched.reduce<FieldDelta[]>((acc, { field, label }) => {
    const beforeVal = String(t0[field]);
    const afterVal = String(t1[field]);
    if (beforeVal !== afterVal) {
      acc.push({
        field,
        label,
        before: beforeVal,
        after: afterVal,
      });
    }
    return acc;
  }, []);
}

const SIGNAL_ORDER: Record<SignalType, number> = {
  CHAMPION_JOB_CHANGE: 1,
  INTERNAL_PROMOTION: 2,
  DOMAIN_REBRAND: 3,
  CONTACT_DECAY: 4,
  NON_CHAMPION_MOVE: 5,
  STABLE: 6,
};

function classifyPair(
  t0: ContactRecord | null,
  t1: ContactRecord | null,
  matchAnchor: MatchAnchor,
  matchConfidence: number
): SignalEvent {
  if (t0 && !t1) {
    return {
      id: `sig-${t0.contact_id}`,
      contactId: t0.contact_id,
      fullName: t0.full_name,
      signalType: 'CONTACT_DECAY',
      priority: 'Hygiene',
      matchAnchor: 'unmatched_t0',
      matchConfidence: 1,
      reason: 'Present in T0 snapshot but missing in T1 — flag as DO_NOT_EMAIL to protect sender reputation.',
      t0,
      t1: null,
      deltas: [
        {
          field: 'email',
          label: 'Email',
          before: t0.email,
          after: 'MISSING IN T1',
        },
      ],
      dealValueAtStake: t0.deal_value_at_stake,
      renewalRiskValue: t0.account_status === 'Customer' ? t0.deal_value_at_stake : 0,
      warmPipelineValue: 0,
      isActionable: true,
      queueStatus: 'PENDING_REVIEW',
    };
  }

  if (!t0 && t1) {
    return {
      id: `sig-${t1.contact_id}`,
      contactId: t1.contact_id,
      fullName: t1.full_name,
      signalType: 'STABLE',
      priority: 'None',
      matchAnchor: 'new_in_t1',
      matchConfidence: 1,
      reason: 'Newly added in T1 snapshot with no historical T0 baseline.',
      t0: null,
      t1,
      deltas: [],
      dealValueAtStake: t1.deal_value_at_stake,
      renewalRiskValue: 0,
      warmPipelineValue: 0,
      isActionable: false,
      queueStatus: 'PENDING_REVIEW',
    };
  }

  // Both t0 and t1 exist
  const prev = t0 as ContactRecord;
  const curr = t1 as ContactRecord;
  const deltas = computeDeltas(prev, curr);
  const d0 = normalizeDomain(prev.company_domain);
  const d1 = normalizeDomain(curr.company_domain);

  // 1. Check bounced/invalid email decay first
  if (isEmailInvalid(curr.email)) {
    return {
      id: `sig-${prev.contact_id}`,
      contactId: prev.contact_id,
      fullName: curr.full_name,
      signalType: 'CONTACT_DECAY',
      priority: 'Hygiene',
      matchAnchor,
      matchConfidence,
      reason: `Hard-bounced or invalid email detected (${curr.email}). Suppress from sequences immediately.`,
      t0: prev,
      t1: curr,
      deltas,
      dealValueAtStake: curr.deal_value_at_stake,
      renewalRiskValue: prev.account_status === 'Customer' ? prev.deal_value_at_stake : 0,
      warmPipelineValue: 0,
      isActionable: true,
      queueStatus: 'PENDING_REVIEW',
    };
  }

  // 2. Domain change: check M&A / rebrand guard before job change
  if (d0 !== d1) {
    if (isDomainRebrand(prev, curr)) {
      return {
        id: `sig-${prev.contact_id}`,
        contactId: prev.contact_id,
        fullName: curr.full_name,
        signalType: 'DOMAIN_REBRAND',
        priority: 'Guard',
        matchAnchor,
        matchConfidence,
        reason: `Root company token & title continuity matched (${d0} → ${d1}). Protected from false-positive job-change alert.`,
        t0: prev,
        t1: curr,
        deltas,
        dealValueAtStake: curr.deal_value_at_stake,
        renewalRiskValue: 0,
        warmPipelineValue: 0,
        isActionable: true,
        queueStatus: 'PENDING_REVIEW',
      };
    }

    if (prev.is_champion) {
      return {
        id: `sig-${prev.contact_id}`,
        contactId: prev.contact_id,
        fullName: curr.full_name,
        signalType: 'CHAMPION_JOB_CHANGE',
        priority: 'Tier-1',
        matchAnchor,
        matchConfidence,
        reason: `Former ${prev.last_opportunity_stage} champion moved from ${prev.company_name} to ${curr.company_name} (${curr.account_status}).`,
        t0: prev,
        t1: curr,
        deltas,
        dealValueAtStake: curr.deal_value_at_stake,
        renewalRiskValue: prev.account_status === 'Customer' ? prev.deal_value_at_stake : 0,
        warmPipelineValue: curr.deal_value_at_stake,
        isActionable: true,
        queueStatus: 'PENDING_REVIEW',
      };
    }

    return {
      id: `sig-${prev.contact_id}`,
      contactId: prev.contact_id,
      fullName: curr.full_name,
      signalType: 'NON_CHAMPION_MOVE',
      priority: 'Low',
      matchAnchor,
      matchConfidence,
      reason: `Non-champion contact (${prev.seniority_tier} → ${curr.seniority_tier}) changed domains. Deprioritized as low-signal noise.`,
      t0: prev,
      t1: curr,
      deltas,
      dealValueAtStake: curr.deal_value_at_stake,
      renewalRiskValue: 0,
      warmPipelineValue: 0,
      isActionable: false,
      queueStatus: 'PENDING_REVIEW',
    };
  }

  // 3. Same domain: check internal promotion
  const rank0 = SENIORITY_RANK[prev.seniority_tier];
  const rank1 = SENIORITY_RANK[curr.seniority_tier];
  if (rank1 > rank0) {
    const priority: SignalPriority = 'Expansion';
    return {
      id: `sig-${prev.contact_id}`,
      contactId: prev.contact_id,
      fullName: curr.full_name,
      signalType: 'INTERNAL_PROMOTION',
      priority,
      matchAnchor,
      matchConfidence,
      reason: `Promoted at ${curr.company_name} (${prev.seniority_tier} → ${curr.seniority_tier}). Higher budget & executive authority unlocked.`,
      t0: prev,
      t1: curr,
      deltas,
      dealValueAtStake: curr.deal_value_at_stake,
      renewalRiskValue: 0,
      warmPipelineValue: Math.max(0, curr.deal_value_at_stake - prev.deal_value_at_stake),
      isActionable: true,
      queueStatus: 'PENDING_REVIEW',
    };
  }

  // 4. Stable
  return {
    id: `sig-${prev.contact_id}`,
    contactId: prev.contact_id,
    fullName: curr.full_name,
    signalType: 'STABLE',
    priority: 'None',
    matchAnchor,
    matchConfidence,
    reason: 'No material title, seniority, company, or email change detected.',
    t0: prev,
    t1: curr,
    deltas,
    dealValueAtStake: curr.deal_value_at_stake,
    renewalRiskValue: 0,
    warmPipelineValue: 0,
    isActionable: false,
    queueStatus: 'PENDING_REVIEW',
  };
}

/**
 * Deterministic Entity Resolution & Diffing Engine.
 * Primary Anchor: Normalized LinkedIn URL.
 * Secondary Anchor: Fuzzy match on full_name + company/contact continuity.
 */
export function runDiffEngine(
  t0Records: ContactRecord[],
  t1Records: ContactRecord[]
): DiffResult {
  const matchedT1Indices = new Set<number>();
  const signals: SignalEvent[] = [];

  // Index T1 records by normalized LinkedIn URL for O(1) primary matching
  const t1ByLinkedIn = new Map<string, number>();
  t1Records.forEach((record, index) => {
    const key = normalizeLinkedInUrl(record.linkedin_url);
    if (key) {
      t1ByLinkedIn.set(key, index);
    }
  });

  for (const t0 of t0Records) {
    const linkedInKey = normalizeLinkedInUrl(t0.linkedin_url);
    let matchedIndex: number | undefined;
    let anchor: MatchAnchor = 'unmatched_t0';
    let confidence = 0;

    // 1. Primary Anchor: normalized linkedin_url
    if (linkedInKey && t1ByLinkedIn.has(linkedInKey)) {
      const idx = t1ByLinkedIn.get(linkedInKey);
      if (idx !== undefined && !matchedT1Indices.has(idx)) {
        matchedIndex = idx;
        anchor = 'linkedin_url';
        confidence = 1.0;
      }
    }

    // 2. Secondary Anchor (Fallback): fuzzy full_name + historical context
    if (matchedIndex === undefined) {
      let bestScore = 0;
      let bestIdx = -1;

      t1Records.forEach((candidate, idx) => {
        if (matchedT1Indices.has(idx)) return;
        const nameScore = stringSimilarity(t0.full_name, candidate.full_name);
        const domainBonus =
          normalizeDomain(t0.company_domain) === normalizeDomain(candidate.company_domain)
            ? 0.12
            : 0;
        const idBonus = t0.contact_id === candidate.contact_id ? 0.15 : 0;
        const combined = Math.min(1, nameScore * 0.85 + domainBonus + idBonus);

        if (nameScore >= 0.82 && combined > bestScore) {
          bestScore = combined;
          bestIdx = idx;
        }
      });

      if (bestIdx >= 0) {
        matchedIndex = bestIdx;
        anchor = 'fuzzy_name_domain';
        confidence = Number(bestScore.toFixed(2));
      }
    }

    if (matchedIndex !== undefined) {
      matchedT1Indices.add(matchedIndex);
      signals.push(classifyPair(t0, t1Records[matchedIndex], anchor, confidence));
    } else {
      signals.push(classifyPair(t0, null, 'unmatched_t0', 1));
    }
  }

  // Include any brand-new T1 records
  t1Records.forEach((t1, idx) => {
    if (!matchedT1Indices.has(idx)) {
      signals.push(classifyPair(null, t1, 'new_in_t1', 1));
    }
  });

  // Sort by operational priority then deal value
  signals.sort((a, b) => {
    const orderDiff = SIGNAL_ORDER[a.signalType] - SIGNAL_ORDER[b.signalType];
    if (orderDiff !== 0) return orderDiff;
    return b.dealValueAtStake - a.dealValueAtStake;
  });

  const kpis: DashboardKPIs = signals.reduce<DashboardKPIs>(
    (acc, sig) => {
      acc.totalContactsDiffed += 1;
      acc.warmPipelineOpportunity += sig.warmPipelineValue;
      acc.renewalRiskAtStake += sig.renewalRiskValue;

      switch (sig.signalType) {
        case 'CHAMPION_JOB_CHANGE':
          acc.championsMoved += 1;
          break;
        case 'INTERNAL_PROMOTION':
          acc.internalPromotions += 1;
          break;
        case 'DOMAIN_REBRAND':
          acc.domainRebrandsCaught += 1;
          break;
        case 'CONTACT_DECAY':
          acc.staleOrBouncedFlagged += 1;
          break;
        case 'NON_CHAMPION_MOVE':
          acc.lowPriorityNoiseFiltered += 1;
          break;
        case 'STABLE':
          acc.stableContacts += 1;
          break;
      }
      return acc;
    },
    {
      totalContactsDiffed: 0,
      warmPipelineOpportunity: 0,
      renewalRiskAtStake: 0,
      championsMoved: 0,
      internalPromotions: 0,
      domainRebrandsCaught: 0,
      staleOrBouncedFlagged: 0,
      lowPriorityNoiseFiltered: 0,
      stableContacts: 0,
    }
  );

  return { signals, kpis };
}

