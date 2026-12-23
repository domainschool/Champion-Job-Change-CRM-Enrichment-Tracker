import { OutreachDraft, OutreachTone, SignalEvent } from '../types/champion';

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCompactCurrency(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${Math.round(value / 1_000)}k`;
  return `$${value}`;
}

/**
 * Generates contextual local outreach templates adhering to "First 90 Days" psychology:
 * never uses robotic phrasing like "I noticed on LinkedIn you switched jobs."
 */
export function generateLocalOutreachDraft(
  signal: SignalEvent,
  tone: OutreachTone
): OutreachDraft {
  const firstName = signal.fullName.split(' ')[0] ?? signal.fullName;
  const oldCompany = signal.t0?.company_name ?? 'your previous team';
  const oldTitle = signal.t0?.title ?? 'your prior role';
  const newCompany = signal.t1?.company_name ?? oldCompany;
  const newTitle = signal.t1?.title ?? oldTitle;
  const oldOwner = signal.t0?.account_owner ?? 'Account Owner';
  const newOwner = signal.t1?.account_owner ?? 'Account Owner';
  const renewalRisk = formatCurrency(signal.renewalRiskValue || signal.dealValueAtStake);
  const pipelineValue = formatCurrency(signal.dealValueAtStake);

  if (signal.signalType === 'INTERNAL_PROMOTION') {
    const bodyByTone: Record<OutreachTone, string> = {
      'Warm & Casual': `Hi ${firstName},\n\nHuge congratulations on stepping into the ${newTitle} seat at ${newCompany}. Watching how much momentum you built as ${oldTitle}, this couldn't be more well-deserved.\n\nNo pitch today—whenever the dust settles over the next few weeks, I'd love to grab 15 minutes to make sure our platform is aligned with your expanded priorities.`,
      Executive: `Hi ${firstName},\n\nCongratulations on the promotion to ${newTitle} at ${newCompany}. Your work driving the partnership forward set a strong foundation.\n\nAs you map out your upcoming quarter, I've put together a brief note on how similar teams scale ROI at the ${signal.t1?.seniority_tier ?? 'executive'} level. Open to a quick 15-minute sync?`,
      'Value-First': `Hi ${firstName},\n\nCongrats on becoming ${newTitle} at ${newCompany}. With the expanded scope, teams in your spot typically look for fast wins around workflow efficiency and reporting visibility.\n\nI'd be happy to share a concise benchmark snapshot from peers at your stage—just say the word.`,
    };

    return {
      aeSubject: `Congrats on the ${newTitle} role, ${firstName}`,
      aeBody: bodyByTone[tone],
      linkedinDm: `Congrats on the promotion to ${newTitle} at ${newCompany}, ${firstName}! Well deserved—here whenever you want to align on your expanded roadmap.`,
      csmSubject: `[Expansion Signal] ${signal.fullName} promoted to ${newTitle} at ${newCompany}`,
      csmAlert: `EXPANSION OPPORTUNITY — ${signal.fullName}\nAccount: ${newCompany} (${signal.t1?.company_domain ?? ''})\nChange: ${oldTitle} → ${newTitle}\nOwner: ${newOwner}\n\nRecommended Next Steps:\n1. Send a personal congratulations note within 48 hours.\n2. Map new budget authority before Q3 QBR.\n3. Position multi-team expansion play (current value: ${pipelineValue}).`,
      reasoning: 'Leverages internal momentum and expanded budget authority without pushing an immediate hard sell.',
      tone,
    };
  }

  if (signal.signalType === 'DOMAIN_REBRAND') {
    return {
      aeSubject: `Domain update verified: ${oldCompany} → ${newCompany}`,
      aeBody: `No external outreach recommended.\n\nOur rebrand guard detected exact title continuity (${newTitle}) and matching root company token (${signal.t0?.company_domain ?? ''} → ${signal.t1?.company_domain ?? ''}).\n\nApprove to silently update the CRM email domain and avoid sending an awkward false-positive "congrats on the new job" email.`,
      linkedinDm: 'No DM needed — internal CRM domain hygiene update only.',
      csmSubject: `[Rebrand Guard] Silent domain update for ${signal.fullName} (${newCompany})`,
      csmAlert: `NO CHURN RISK — M&A / DOMAIN REBRAND DETECTED\nContact: ${signal.fullName} (${newTitle})\nDomain Shift: ${signal.t0?.company_domain ?? ''} → ${signal.t1?.company_domain ?? ''}\n\nAction:\n• Update contact email to ${signal.t1?.email ?? ''}\n• Suppress false-positive job-change sequences.`,
      reasoning: 'Protects account credibility and domain sender reputation by suppressing false-positive alerts.',
      tone,
    };
  }

  if (signal.signalType === 'CONTACT_DECAY') {
    return {
      aeSubject: `Suppress record: ${signal.fullName} (${oldCompany})`,
      aeBody: `No outreach should be sent to ${signal.t0?.email ?? 'this address'}.\n\nRecommended action: Flag as DO_NOT_EMAIL in CRM hygiene queue to protect domain sender reputation and keep bounce rates under 1%.`,
      linkedinDm: 'Verify current employment status manually before resuming contact.',
      csmSubject: `[Hygiene Alert] Stale/Bounced contact at ${oldCompany}: ${signal.fullName}`,
      csmAlert: `DATABASE DECAY DETECTED — ${signal.fullName}\nAccount: ${oldCompany}\nOwner: ${oldOwner}\nReason: ${signal.reason}\n\nAction:\n1. Add ${signal.t0?.email ?? 'record'} to suppression list immediately.\n2. Confirm whether contact departed or changed aliases.\n3. Multi-thread account if active customer (${renewalRisk} at stake).`,
      reasoning: 'Immediate suppression safeguards organization-wide email deliverability.',
      tone,
    };
  }

  // Default: CHAMPION_JOB_CHANGE (First 90 Days buyer psychology)
  const aeByTone: Record<OutreachTone, string> = {
    'Warm & Casual': `Hi ${firstName},\n\nThrilled to hear about your move to ${newCompany} as ${newTitle}—they're lucky to have you steering the ship.\n\nWe really enjoyed building alongside you at ${oldCompany}, and I know the first 90 days in a new seat are a whirlwind of audits and quick wins. No agenda at all, just wanted to wish you the best and offer myself as a sounding board whenever you settle in.\n\nBest,\n${newOwner}`,
    Executive: `Hi ${firstName},\n\nCongratulations on joining ${newCompany} as ${newTitle}. Given the results you delivered at ${oldCompany}, this is an exciting next chapter.\n\nWhenever you're through initial onboarding, I'd welcome a brief 15-minute conversation on how we could replicate those early wins at ${newCompany} without adding heavy lift for your team.\n\nWarmly,\n${newOwner}`,
    'Value-First': `Hi ${firstName},\n\nCongrats on stepping into the ${newTitle} role at ${newCompany}. Because you already know our playbook from ${oldCompany}, I wanted to make your first 90 days a little lighter.\n\nHappy to share a short teardown of how peers in ${newCompany}'s space fast-tracked time-to-value in their first quarter—no call required unless it's useful.\n\nCheers,\n${newOwner}`,
  };

  const dmByTone: Record<OutreachTone, string> = {
    'Warm & Casual': `Congrats on the new ${newTitle} role at ${newCompany}, ${firstName}! Loved partnering at ${oldCompany}—no pitch, just cheering you on through the first 90 days.`,
    Executive: `Congratulations on joining ${newCompany} as ${newTitle}, ${firstName}. Would love to reconnect once onboarding settles to share a quick win framework.`,
    'Value-First': `Congrats on ${newCompany}, ${firstName}! Happy to send a 1-page benchmark from our work at ${oldCompany} whenever you're auditing tools.`,
  };

  return {
    aeSubject: `Cheering you on at ${newCompany}, ${firstName}`,
    aeBody: aeByTone[tone],
    linkedinDm: dmByTone[tone],
    csmSubject: `[URGENT CHURN RISK] Champion ${signal.fullName} departed ${oldCompany} (${renewalRisk})`,
    csmAlert: `RENEWAL RISK SCORE: 9/10 — CHAMPION DEPARTED\nAccount at Risk: ${oldCompany} (${signal.t0?.company_domain ?? ''})\nDeparted Champion: ${signal.fullName} (${oldTitle})\nDeal Value at Risk: ${renewalRisk}\nCSM Owner: ${oldOwner}\n\nNew Destination: ${newCompany} (${newTitle}) — routed to AE ${newOwner}\n\nRecommended Next Steps (Next 72 Hours):\n1. Identify replacement buyer / executive sponsor inside ${oldCompany}.\n2. Audit product usage drop-off across remaining power users.\n3. Schedule a health check-in referencing the value delivered during the ${signal.t0?.last_opportunity_stage ?? 'Closed-Won'} rollout.`,
    reasoning:
      'References past partnership success with zero robotic tracking language, targeting the high-intent First 90 Days buying window.',
    tone,
  };
}

/**
 * Exports approved or synced action queue items into a CRM-ready CSV file.
 */
export function exportQueueToCsv(signals: SignalEvent[]): void {
  const headers = [
    'signal_id',
    'full_name',
    'signal_type',
    'priority',
    'queue_status',
    'crm_task_id',
    'match_anchor',
    't0_company',
    't0_domain',
    't0_title',
    't0_owner',
    't1_company',
    't1_domain',
    't1_title',
    't1_email',
    't1_owner',
    'warm_pipeline_usd',
    'renewal_risk_usd',
  ];

  const escapeCsv = (val: string | number): string => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = signals.map((s) =>
    [
      s.id,
      s.fullName,
      s.signalType,
      s.priority,
      s.queueStatus,
      s.crmTaskId ?? '',
      s.matchAnchor,
      s.t0?.company_name ?? '',
      s.t0?.company_domain ?? '',
      s.t0?.title ?? '',
      s.t0?.account_owner ?? '',
      s.t1?.company_name ?? '',
      s.t1?.company_domain ?? '',
      s.t1?.title ?? '',
      s.t1?.email ?? '',
      s.t1?.account_owner ?? '',
      s.warmPipelineValue,
      s.renewalRiskValue,
    ]
      .map(escapeCsv)
      .join(',')
  );

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `championpulse-crm-export-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

