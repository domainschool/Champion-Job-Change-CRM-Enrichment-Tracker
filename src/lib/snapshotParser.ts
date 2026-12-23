import { AccountStatus, ContactRecord, OpportunityStage, SeniorityTier } from '../types/champion';

const VALID_SENIORITY: SeniorityTier[] = ['C-Level', 'VP', 'Director', 'Manager', 'IC', 'Intern'];
const VALID_STATUS: AccountStatus[] = ['Customer', 'Target Account', 'Prospect', 'Churned'];
const VALID_STAGES: OpportunityStage[] = ['Closed-Won', 'Negotiation', 'Discovery', 'None'];

function normalizeRecord(raw: Record<string, unknown>, index: number): ContactRecord {
  const getString = (key: string, fallback = ''): string => {
    const val = raw[key];
    return typeof val === 'string' ? val.trim() : fallback;
  };

  const rawSeniority = getString('seniority_tier', 'IC') as SeniorityTier;
  const rawStatus = getString('account_status', 'Prospect') as AccountStatus;
  const rawStage = getString('last_opportunity_stage', 'None') as OpportunityStage;
  const rawChampion = raw['is_champion'];
  const isChampion =
    rawChampion === true || String(rawChampion).toLowerCase() === 'true' || rawChampion === 1;
  const dealVal = Number(raw['deal_value_at_stake'] ?? 0);

  return {
    contact_id: getString('contact_id', `custom-${index + 1}`),
    full_name: getString('full_name', `Contact ${index + 1}`),
    email: getString('email', ''),
    linkedin_url: getString('linkedin_url', ''),
    company_name: getString('company_name', ''),
    company_domain: getString('company_domain', ''),
    title: getString('title', ''),
    seniority_tier: VALID_SENIORITY.includes(rawSeniority) ? rawSeniority : 'IC',
    account_status: VALID_STATUS.includes(rawStatus) ? rawStatus : 'Prospect',
    is_champion: isChampion,
    deal_value_at_stake: Number.isFinite(dealVal) ? dealVal : 0,
    last_opportunity_stage: VALID_STAGES.includes(rawStage) ? rawStage : 'None',
    account_owner: getString('account_owner', 'Unassigned'),
  };
}

function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

/**
 * Parses a pasted or uploaded JSON array or CSV string into ContactRecord[].
 */
export function parseSnapshotInput(input: string, label: string): ContactRecord[] {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new Error(`${label} snapshot is empty.`);
  }

  // Try JSON first
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      throw new Error(`${label} contains invalid JSON syntax.`);
    }

    const arrayData = Array.isArray(parsed)
      ? parsed
      : typeof parsed === 'object' &&
          parsed !== null &&
          Array.isArray((parsed as Record<string, unknown>).contacts)
        ? ((parsed as Record<string, unknown>).contacts as unknown[])
        : null;

    if (!arrayData || arrayData.length === 0) {
      throw new Error(`${label} JSON must be a non-empty array of contact objects.`);
    }

    return arrayData.map((item, idx) => {
      if (typeof item !== 'object' || item === null) {
        throw new Error(`${label} item at index ${idx} must be an object.`);
      }
      return normalizeRecord(item as Record<string, unknown>, idx);
    });
  }

  // Fallback to CSV
  const lines = trimmed.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    throw new Error(`${label} CSV must include a header row and at least one contact row.`);
  }

  const headers = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  if (!headers.includes('full_name') && !headers.includes('email')) {
    throw new Error(`${label} CSV must include at least "full_name" or "email" columns.`);
  }

  return lines.slice(1).map((line, idx) => {
    const values = splitCsvLine(line);
    const obj: Record<string, unknown> = {};
    headers.forEach((h, colIdx) => {
      obj[h] = values[colIdx] ?? '';
    });
    return normalizeRecord(obj, idx);
  });
}

