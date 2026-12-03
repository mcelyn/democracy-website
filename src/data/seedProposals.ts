import { ProposalRecord, ProposalTemplate } from '../types/proposal';

export const TARGET_OFFICES = [
  'Office of the Provost & Academic Senate',
  'Admissions & Financial Aid',
  'Research & Career Services',
  'Faculty & Staff Hiring Board',
  'Student Affairs & Campus Governance',
];

export const PROPOSAL_TEMPLATES: ProposalTemplate[] = [
  {
    id: 'listen-consultation',
    label: 'Listen: Pre-Decision Policy Consultation',
    pillar: 'listen',
    targetOffice: 'Office of the Provost & Academic Senate',
    title: 'Require 14-day student & staff comment periods before academic policy votes',
    barrierObserved:
      'Major changes to advising, attendance, and grading policies are often announced after committee votes without advance input from first-generation or working students.',
    proposedChange:
      'Publish draft policy summaries 14 days prior to Senate votes with a structured, anonymous comment portal whose responses are summarized in the public minutes.',
    successMetric:
      '100% of major academic policy changes include a documented pre-vote comment summary and written rationale for adopted or rejected feedback.',
  },
  {
    id: 'measure-funding',
    label: 'Measure: Audit Research & Leadership Access',
    pillar: 'measure',
    targetOffice: 'Research & Career Services',
    title: 'Publish annual disaggregation of paid research & student leadership stipends',
    barrierObserved:
      'Aggregate enrollment numbers show diversity, yet students lack visibility into who receives paid lab fellowships, conference travel funds, and student governance stipends.',
    proposedChange:
      'Release an annual anonymized access report breaking down paid vs. unpaid research placements and leadership awards by Pell eligibility, first-generation status, and demographics.',
    successMetric:
      'Annual access report published each fall alongside survey scores on whether students feel respected and able to influence departmental decisions.',
  },
  {
    id: 'dismantle-unpaid',
    label: 'Dismantle: End Unpaid Departmental Internships',
    pillar: 'dismantle',
    targetOffice: 'Research & Career Services',
    title: 'Eliminate unpaid credit-bearing internships across university-affiliated offices',
    barrierObserved:
      'Nearly half of women, Black, Pell-recipient, and first-generation interns in national NACE data work unpaid—forcing students who rely on current jobs to opt out.',
    proposedChange:
      'Require all university-sponsored internships and campus fellowships to pay at least local living wage or fund equivalent stipends through a central equity pool.',
    successMetric:
      'Paid internship share reaches 100% for university-hosted roles within two academic years, closing the Pell vs. non-Pell participation gap.',
  },
];

export const SEED_PROPOSALS: ProposalRecord[] = [
  {
    id: 'PNI-2026-001',
    title: 'Convert all campus-hosted summer research assistantships from volunteer to paid hourly stipends',
    pillar: 'dismantle',
    targetOffice: 'Research & Career Services',
    status: 'implemented',
    submittedAt: '2026-09-14',
    authorLabel: 'First-Gen STEM Coalition',
    attributionMode: 'named',
    barrierObserved:
      'Several humanities and life-science labs required 15–20 unpaid hours per week before students could qualify for funded thesis fellowships, excluding Pell recipients who work off-campus.',
    proposedChange:
      'Create a centralized Provost Stipend Fund guaranteeing at least $18/hr for all approved undergraduate research placements.',
    successMetric:
      'Zero unpaid university-listed research placements and measurable increase in Pell-recipient participation in summer labs.',
    endorsements: 142,
    leadershipResponse: {
      reviewingBody: 'Office of Undergraduate Research & Provost Budget Committee',
      updatedAt: '2026-11-02',
      explanation:
        'Approved. Departmental audits confirmed 34% of entry-level lab roles were unpaid. We reallocated $420K in endowment reserve funds to establish paid undergraduate research stipends starting Spring 2027.',
      outcomeDetail: 'Policy directive #UR-2026-11 enacted; stipend applications open Jan 15.',
    },
  },
  {
    id: 'PNI-2026-002',
    title: 'Establish confidential non-retaliation reporting with tracked 15-day institutional response',
    pillar: 'listen',
    targetOffice: 'Student Affairs & Campus Governance',
    status: 'under_review',
    submittedAt: '2026-10-19',
    authorLabel: 'Confidential Submission',
    attributionMode: 'confidential',
    barrierObserved:
      'Students who experience identity-based targeting in lab groups hesitate to report through departmental chairs because the same faculty control letters of recommendation and funding.',
    proposedChange:
      'Create an independent ombuds intake channel decoupled from academic departments, paired with anonymized aggregate outcome logs.',
    successMetric:
      '90% of reporters receive an initial procedural update within 15 business days without academic retaliation.',
    endorsements: 98,
    leadershipResponse: {
      reviewingBody: 'Vice President for Student Affairs & Ombuds Working Group',
      updatedAt: '2026-11-18',
      explanation:
        'Under active review with General Counsel and Faculty Senate to ensure third-party intake complies with FERPA while shielding complainants from supervisory conflicts of interest.',
      outcomeDetail: 'Draft charter scheduled for December Senate reading.',
    },
  },
  {
    id: 'PNI-2026-003',
    title: 'Audit non-faculty staff hiring for unnecessary bachelor’s degree requirements',
    pillar: 'dismantle',
    targetOffice: 'Faculty & Staff Hiring Board',
    status: 'implemented',
    submittedAt: '2026-08-29',
    authorLabel: 'Campus Staff Equity Assembly',
    attributionMode: 'named',
    barrierObserved:
      'Administrative coordinator and facilities support postings routinely listed four-year degrees as mandatory even when day-to-day duties depended on operational experience.',
    proposedChange:
      'Require hiring managers to justify degree prerequisites in writing or replace them with skills-based experience equivalencies.',
    successMetric:
      'Increase in qualified local applicants advancing to first-round interviews across administrative bands.',
    endorsements: 76,
    leadershipResponse: {
      reviewingBody: 'Human Resources & Staff Senate',
      updatedAt: '2026-10-25',
      explanation:
        'Adopted across 68 administrative job classifications. HR removed blanket degree requirements where no state licensure applies and trained 45 search committees on structured rubrics.',
      outcomeDetail: 'Updated Hiring Guidelines v4.2 live in Taleo/Workday.',
    },
  },
  {
    id: 'PNI-2026-004',
    title: 'Mandate live public Q&A prior to all tuition and mandatory student fee increases',
    pillar: 'listen',
    targetOffice: 'Office of the Provost & Academic Senate',
    status: 'declined',
    submittedAt: '2026-09-22',
    authorLabel: 'Graduate & Professional Student Caucus',
    attributionMode: 'named',
    barrierObserved:
      'Fee adjustments are often posted on Board agendas 48 hours before final approval, leaving insufficient time for working and commuting students to respond.',
    proposedChange:
      'Require a binding student referendum or two live evening town halls before any fee vote.',
    successMetric:
      'Minimum 10-day advance notice and published transcript of student questions before Board votes.',
    endorsements: 114,
    leadershipResponse: {
      reviewingBody: 'Board of Trustees Finance Committee',
      updatedAt: '2026-11-05',
      explanation:
        'Declined as written because state charter vests tuition authority solely in the Board and precludes binding referenda. However, leadership adopted the 10-day advance agenda publication rule and added a written Q&A digest prior to each spring budget vote.',
      outcomeDetail: 'Partial procedural reform adopted (10-day notice window).',
    },
  },
  {
    id: 'PNI-2026-005',
    title: 'Disaggregate annual climate survey by academic fit, psychological safety, and influence',
    pillar: 'measure',
    targetOffice: 'Office of the Provost & Academic Senate',
    status: 'under_review',
    submittedAt: '2026-11-01',
    authorLabel: 'Institutional Research Student Fellows',
    attributionMode: 'named',
    barrierObserved:
      'Current campus surveys report a single overall satisfaction average (78%), masking sharp disparities in classroom belonging and whether students feel safe expressing disagreement.',
    proposedChange:
      'Separate overall enrollment/satisfaction metrics from lived belonging, disagreement safety, and decision-influence metrics across student subgroups.',
    successMetric:
      'Department chairs receive subgroup-level belonging & psychological safety dashboards each spring.',
    endorsements: 63,
    leadershipResponse: {
      reviewingBody: 'Office of Institutional Effectiveness',
      updatedAt: '2026-11-24',
      explanation:
        'Survey instrument redesign is in pilot testing for Spring 2027. Privacy thresholds (minimum n=15 per cell) are being finalized so small demographic groups remain protected.',
    },
  },
  {
    id: 'PNI-2026-006',
    title: 'Eliminate legacy applicant weighting in undergraduate scholarship & honors selection',
    pillar: 'dismantle',
    targetOffice: 'Admissions & Financial Aid',
    status: 'submitted',
    submittedAt: '2026-11-28',
    authorLabel: 'Confidential Submission',
    attributionMode: 'confidential',
    barrierObserved:
      'While legacy status was removed from general admission, alumni-tie essays still appear on departmental honors scholarship rubrics.',
    proposedChange:
      'Audit all departmental scholarship rubrics and remove family alumni affiliation points or tie-breakers.',
    successMetric:
      '100% of merit and honors scholarship rubrics rely strictly on academic, leadership, and financial-barrier context.',
    endorsements: 41,
    leadershipResponse: null,
  },
  {
    id: 'PNI-2026-007',
    title: 'Publish comparative executive vs. front-line staff inclusion perception scores',
    pillar: 'measure',
    targetOffice: 'Faculty & Staff Hiring Board',
    status: 'declined',
    submittedAt: '2026-10-03',
    authorLabel: 'University Staff Advisory Council',
    attributionMode: 'named',
    barrierObserved:
      'Senior leadership reports high confidence in campus inclusivity while hourly and frontline workers report limited advancement resources and voice.',
    proposedChange:
      'Publish an annual side-by-side Executive vs. Frontline Staff perception gap scorecard broken down by division.',
    successMetric:
      'Gap between executive and staff inclusion scores narrowed by 15 points over three years.',
    endorsements: 89,
    leadershipResponse: {
      reviewingBody: 'Cabinet & Chief Human Resources Officer',
      updatedAt: '2026-11-12',
      explanation:
        'Declined at the individual division level because small unit executive cohorts (3–5 leaders) could be personally identified. Leadership agreed to publish an institution-wide Senior Leadership vs. Staff & Faculty perception gap index in the Spring 2027 report.',
      outcomeDetail: 'Institution-wide perception gap index approved in place of division-level release.',
    },
  },
];
