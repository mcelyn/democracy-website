export type Pillar = 'listen' | 'measure' | 'dismantle';

export type ProposalStatus =
  | 'submitted'
  | 'under_review'
  | 'implemented'
  | 'declined';

export type AttributionMode = 'named' | 'confidential';

export interface ProposalRecord {
  id: string;
  title: string;
  pillar: Pillar;
  targetOffice: string;
  status: ProposalStatus;
  submittedAt: string;
  authorLabel: string;
  attributionMode: AttributionMode;
  barrierObserved: string;
  proposedChange: string;
  successMetric: string;
  endorsements: number;
  leadershipResponse: {
    reviewingBody: string;
    updatedAt: string;
    explanation: string;
    outcomeDetail?: string;
  } | null;
}

export interface ProposalTemplate {
  id: string;
  label: string;
  pillar: Pillar;
  targetOffice: string;
  title: string;
  barrierObserved: string;
  proposedChange: string;
  successMetric: string;
}
