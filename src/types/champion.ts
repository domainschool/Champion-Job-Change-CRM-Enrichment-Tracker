export type SeniorityTier =
  | 'C-Level'
  | 'VP'
  | 'Director'
  | 'Manager'
  | 'IC'
  | 'Intern';

export type AccountStatus = 'Customer' | 'Target Account' | 'Prospect' | 'Churned';

export type OpportunityStage = 'Closed-Won' | 'Negotiation' | 'Discovery' | 'None';

export type SignalType =
  | 'CHAMPION_JOB_CHANGE'
  | 'INTERNAL_PROMOTION'
  | 'DOMAIN_REBRAND'
  | 'CONTACT_DECAY'
  | 'NON_CHAMPION_MOVE'
  | 'STABLE';

export type SignalPriority = 'Tier-1' | 'Expansion' | 'Guard' | 'Hygiene' | 'Low' | 'None';

export type MatchAnchor = 'linkedin_url' | 'fuzzy_name_domain' | 'unmatched_t0' | 'new_in_t1';

export type QueueStatus = 'PENDING_REVIEW' | 'APPROVED' | 'SYNCED_TO_CRM' | 'DISMISSED';

export type OutreachTone = 'Warm & Casual' | 'Executive' | 'Value-First';

export type WorkspaceRole = 'RevOps' | 'AE' | 'CSM';

export type ActiveView = 'overview' | 'signals' | 'queue' | 'diff' | 'about';

export interface ContactRecord {
  contact_id: string;
  full_name: string;
  email: string;
  linkedin_url: string;
  company_name: string;
  company_domain: string;
  title: string;
  seniority_tier: SeniorityTier;
  account_status: AccountStatus;
  is_champion: boolean;
  deal_value_at_stake: number;
  last_opportunity_stage: OpportunityStage;
  account_owner: string;
}

export interface OutreachDraft {
  aeSubject: string;
  aeBody: string;
  linkedinDm: string;
  csmSubject: string;
  csmAlert: string;
  reasoning: string;
  tone: OutreachTone;
}

export interface FieldDelta {
  field: keyof ContactRecord;
  label: string;
  before: string;
  after: string;
}

export interface SignalEvent {
  id: string;
  contactId: string;
  fullName: string;
  signalType: SignalType;
  priority: SignalPriority;
  matchAnchor: MatchAnchor;
  matchConfidence: number;
  reason: string;
  t0: ContactRecord | null;
  t1: ContactRecord | null;
  deltas: FieldDelta[];
  dealValueAtStake: number;
  renewalRiskValue: number;
  warmPipelineValue: number;
  isActionable: boolean;
  queueStatus: QueueStatus;
  crmTaskId?: string;
  updatedAt?: string;
}

export interface DashboardKPIs {
  totalContactsDiffed: number;
  warmPipelineOpportunity: number;
  renewalRiskAtStake: number;
  championsMoved: number;
  internalPromotions: number;
  domainRebrandsCaught: number;
  staleOrBouncedFlagged: number;
  lowPriorityNoiseFiltered: number;
  stableContacts: number;
}

export interface SnapshotWindowMeta {
  t0Label: string;
  t1Label: string;
  source: 'demo' | 'custom';
}

export interface DiffResult {
  signals: SignalEvent[];
  kpis: DashboardKPIs;
}

