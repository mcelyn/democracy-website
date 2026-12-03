import { Pillar } from '../types/proposal';

export interface HeroPillarBrief {
  id: Pillar;
  word: string;
  index: string;
  subtitle: string;
  description: string;
  examples: string[];
  statValue: string;
  statDetail: string;
  statCitation: string;
}

export const HERO_PILLARS: HeroPillarBrief[] = [
  {
    id: 'listen',
    word: 'Listen',
    index: '01 / GIVING PEOPLE A SAY',
    subtitle: 'Participatory input before decisions are finalized',
    description:
      'Create genuine opportunities for students, staff, and faculty to shape policies before major decisions are made—alongside confidential channels to report exclusion without fear of retaliation.',
    examples: [
      'Invite input before major policy or curriculum changes lock in',
      'Establish confidential, non-retaliatory reporting channels',
      'Publish formal institutional responses to community proposals',
    ],
    statValue: '1 in 3',
    statDetail: 'Students experienced identity-based exclusion or targeting.',
    statCitation: 'EAB, 2024 First-Year Experience Survey (n = 12,654)',
  },
  {
    id: 'measure',
    word: 'Measure',
    index: '02 / EVALUATING LIVED EXPERIENCE',
    subtitle: 'Beyond demographic headcounts to access and influence',
    description:
      'Examine who actually receives leadership roles, research positions, and funding—and survey whether people feel respected, safe to express disagreement, and able to influence decisions.',
    examples: [
      'Audit leadership appointments, research fellowships, and grant awards',
      'Survey psychological safety to express disagreement',
      'Measure perceived influence alongside demographic representation',
    ],
    statValue: '~90% vs. ≤60%',
    statDetail:
      'Gap between executives and workers perceiving positive workplace outcomes.',
    statCitation: 'Deloitte, June 2024 (n = 3,150 across 4 countries)',
  },
  {
    id: 'dismantle',
    word: 'Dismantle',
    index: '03 / REMOVING SYSTEMIC BARRIERS',
    subtitle: 'Concrete institutional reform of policies and gatekeeping',
    description:
      'Take concrete action to revise institutional policies and practices that create unequal access—such as auditing admissions criteria, hiring requirements, and unpaid work structures.',
    examples: [
      'Review admissions and hiring criteria to remove unnecessary gatekeeping',
      'Replace unpaid internships and volunteer roles with funded opportunities',
      'Disclose how financial and academic resources are distributed',
    ],
    statValue: '24.3%',
    statDetail:
      'Cited unpaid opportunities as a direct barrier to taking an internship.',
    statCitation: 'NACE, 2024 Student Survey',
  },
];

export interface AcademicFitRow {
  group: string;
  excellent: number;
  aboveAverage: number;
  average: number;
  belowAverage: number;
  poor: number;
}

export const ACADEMIC_FIT_ROWS: AcademicFitRow[] = [
  { group: 'Total', excellent: 12, aboveAverage: 26, average: 47, belowAverage: 11, poor: 3 },
  { group: 'AAPI', excellent: 11, aboveAverage: 31, average: 45, belowAverage: 11, poor: 2 },
  { group: 'Black', excellent: 11, aboveAverage: 22, average: 49, belowAverage: 13, poor: 5 },
  { group: 'Hispanic', excellent: 9, aboveAverage: 21, average: 52, belowAverage: 13, poor: 5 },
  { group: 'Other', excellent: 14, aboveAverage: 23, average: 47, belowAverage: 14, poor: 2 },
  { group: 'White', excellent: 14, aboveAverage: 29, average: 45, belowAverage: 9, poor: 3 },
];

export interface NacePaidRow {
  category: 'All' | 'Gender' | 'Race' | 'LGBTQ+' | 'Pell' | 'First-Gen';
  group: string;
  paid: number;
  unpaid: number;
}

export const NACE_PAID_ROWS: NacePaidRow[] = [
  { category: 'All', group: 'All Students', paid: 59.2, unpaid: 40.8 },
  { category: 'Gender', group: 'Men', paid: 76.4, unpaid: 23.6 },
  { category: 'Gender', group: 'Women', paid: 51.5, unpaid: 48.5 },
  { category: 'Race', group: 'Asian', paid: 74.2, unpaid: 25.8 },
  { category: 'Race', group: 'Black', paid: 50.6, unpaid: 49.4 },
  { category: 'Race', group: 'Hispanic', paid: 54.9, unpaid: 45.1 },
  { category: 'Race', group: 'White', paid: 58.1, unpaid: 41.9 },
  { category: 'LGBTQ+', group: 'Identify as LGBTQ+', paid: 53.2, unpaid: 46.8 },
  { category: 'LGBTQ+', group: 'Do not identify as LGBTQ+', paid: 59.8, unpaid: 40.2 },
  { category: 'Pell', group: 'Pell Grant Recipient', paid: 53.5, unpaid: 46.5 },
  { category: 'Pell', group: 'Not a Pell Grant Recipient', paid: 61.0, unpaid: 39.0 },
  { category: 'First-Gen', group: 'First Generation', paid: 53.8, unpaid: 46.2 },
  { category: 'First-Gen', group: 'Not First Generation', paid: 59.9, unpaid: 40.1 },
];

export const WORKPLACE_CONTEXT_ROWS = [
  {
    stat: '75%',
    finding: 'Of workers had felt excluded in their workplace at some point',
    source: 'EY, global survey conducted in 2023',
  },
  {
    stat: '56%',
    finding:
      'Of workers were reluctant or unable to share parts of their identity at work for fear it would hold them back',
    source: 'EY, 2023',
  },
  {
    stat: '72%',
    finding:
      'Of LGBTQ+ workers agreed they had equal access to opportunities and resources',
    source: 'SHRM, U.S. research published in 2024',
  },
  {
    stat: '71%',
    finding: 'Of LGBTQ+ workers described their workgroups as inclusive',
    source: 'SHRM, 2024',
  },
];

export const CAMPAIGN_POSTERS = [
  {
    id: 'poster-01',
    tag: 'POSTER 01 / LISTEN',
    stat: '1 IN 3.',
    headline: "They entered the institution. That doesn't mean they felt accepted.",
    citation:
      'One in three surveyed students reported identity-based targeting, criticism, or exclusion. EAB First-Year Experience Survey, 2024 (n = 12,654).',
    theme: 'ink' as const,
  },
  {
    id: 'poster-02',
    tag: 'POSTER 02 / MEASURE',
    stat: '~90% vs. ≤60%',
    headline:
      "A positive report from leadership isn't the same as a positive experience for everyone.",
    citation:
      'Deloitte Workplace Well-being Survey, June 2024 (n = 3,150 executives, managers, and workers across four countries; multi-dimensional summary).',
    theme: 'acid' as const,
  },
  {
    id: 'poster-03',
    tag: 'POSTER 03 / DISMANTLE',
    stat: '24.3%',
    headline: "An opportunity isn't accessible if you can't afford to take it.",
    citation:
      'Students identified unpaid internships as a barrier to participation (and 38.9% cited needing to stay at their current job). NACE Student Survey, 2024.',
    theme: 'vermilion' as const,
  },
];

export const DEMOCRATIC_PRINCIPLES = [
  {
    title: 'Participation',
    summary:
      'Decision-making invites affected students, staff, and faculty before policies are finalized.',
  },
  {
    title: 'Representation',
    summary:
      'Access to leadership, research grants, and funded roles reflects the full campus community.',
  },
  {
    title: 'Transparency',
    summary:
      'Proposals are tracked publicly—showing what is submitted, under review, adopted, or declined.',
  },
  {
    title: 'Accountability',
    summary:
      'Leadership publishes explicit reasoning for every outcome, closing the feedback black box.',
  },
];
