/**
 * The standard documents Local Government Units post under the DILG
 * Full Disclosure Policy (FDP). Each card now names the REAL authoritative
 * source where the data lives, so nothing on the page is unverifiable.
 */

export type DocStatus = 'figures' | 'live' | 'filed';

export interface DisclosureFigure {
  value: number;
  label: string;
}

export interface DisclosureSample {
  title: string;
  amount: string;
  meta: string;
}

export interface DisclosureDoc {
  name: string;
  description: string;
  group: 'Budget & Finance' | 'Procurement' | 'Special Funds';
  /** figures = verified numbers · live = live PhilGEPS · filed = points to the official filing */
  status: DocStatus;
  sourceLabel: string;
  sourceUrl: string;
  sourceNote: string;
  figures?: DisclosureFigure[];
  sample?: DisclosureSample;
}

export const FDP_PORTAL = 'https://fdpp.dilg.gov.ph';
export const FDP_ABOUT = 'https://fdpp.dilg.gov.ph/fdpp/about';
export const PHILGEPS = 'https://www.philgeps.gov.ph/';
export const BLGF_SRE = 'https://blgf.gov.ph/lgu-fiscal-data/';
export const COA_AAR = 'https://www.coa.gov.ph/reports/annual-audit-reports/';

export const disclosureDocs: DisclosureDoc[] = [
  {
    name: 'Annual Budget',
    description: "The municipality's approved yearly budget.",
    group: 'Budget & Finance',
    status: 'filed',
    sourceLabel: 'Sangguniang Bayan appropriation · FDP Portal',
    sourceUrl: FDP_PORTAL,
    sourceNote:
      'Adopted by the Sangguniang Bayan each year and filed on the DILG FDP Portal. The matching receipts are published by BLGF and DBM.',
  },
  {
    name: 'Statement of Receipts and Expenditures (SRE)',
    description: 'Actual income received and money spent.',
    group: 'Budget & Finance',
    status: 'figures',
    figures: [
      { value: 480_463_638, label: 'Total income · FY2026 YTD-Q3' },
      { value: 318_598_042, label: 'Total expenditures · FY2026 YTD-Q3' },
    ],
    sourceLabel: 'BLGF — Statement of Receipts & Expenditures',
    sourceUrl: BLGF_SRE,
    sourceNote:
      'Published by the Bureau of Local Government Finance; mirrored in the DBM BESF and BetterGov Open Data. Same source as this portal’s Budget Dashboard.',
  },
  {
    name: 'Quarterly Statement of Cash Flows',
    description: 'Cash coming in and going out, each quarter.',
    group: 'Budget & Finance',
    status: 'filed',
    sourceLabel: 'COA Annual Audit Report · FDP Portal',
    sourceUrl: COA_AAR,
    sourceNote:
      'Part of Botolan’s audited financial statements. The Commission on Audit publishes the yearly figures; the quarterly version is filed on the FDP Portal.',
  },
  {
    name: 'Statement of Debt Service',
    description: 'Loan payments made by the municipality.',
    group: 'Budget & Finance',
    status: 'figures',
    figures: [
      { value: 13_049_585, label: 'Debt service (interest) · FY2026 YTD-Q3' },
    ],
    sourceLabel: 'BLGF SRE · COA',
    sourceUrl: BLGF_SRE,
    sourceNote:
      'Loan interest and amortization appear in the SRE debt-service line and in the COA audit report.',
  },
  {
    name: 'Annual Procurement Plan / Procurement List',
    description: 'Goods, services and works the LGU plans to buy.',
    group: 'Procurement',
    status: 'live',
    sourceLabel: 'PhilGEPS',
    sourceUrl: PHILGEPS,
    sourceNote:
      'The year’s planned purchases. Every posting is published on PhilGEPS, the official government procurement bulletin.',
  },
  {
    name: 'Items to Bid & Bid Results',
    description: 'Projects put up for bidding and who won.',
    group: 'Procurement',
    status: 'live',
    sample: {
      title: 'Construction of Pavement & Drainage, Purok 2, Brgy. Beneg',
      amount: '₱965,795.00',
      meta: 'ABC · Municipality of Botolan (PhilGEPS)',
    },
    sourceLabel: 'PhilGEPS',
    sourceUrl: PHILGEPS,
    sourceNote:
      'Open bids and awards, posted live on PhilGEPS. Search “Botolan” to see current and past notices.',
  },
  {
    name: 'Abstract of Bids as Calculated',
    description: 'Comparison of the bids received for a project.',
    group: 'Procurement',
    status: 'live',
    sourceLabel: 'PhilGEPS · Bids & Awards Committee',
    sourceUrl: PHILGEPS,
    sourceNote:
      'The BAC’s side-by-side comparison of the bids received, attached to each PhilGEPS award notice.',
  },
];
