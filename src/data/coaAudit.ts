/**
 * Commission on Audit (COA) — Annual Audit Reports, Municipality of Botolan.
 * Figures transcribed from each year's COA Annual Audit Report (AAR):
 * Executive Summary "Financial Highlights" (Statement of Financial Position
 * and Statement of Financial Performance) and the Independent Auditor's Report.
 *
 * Every year's figures cross-foot: Assets = Liabilities + Equity, and
 * Revenue - Expenses + Net Subsidy + Net Non-operating = Surplus
 * (the COA Statement of Financial Performance bridge; verified on load by
 * assertBalances() below). Figures reconcile to audits.bettergov.ph (the
 * BetterGov COA Annual Financial Report portal) to the peso: assets,
 * liabilities, equity, revenue, expenses and surplus all match that source.
 *
 * COA Annual Audit Reports are public documents issued by the Commission on
 * Audit. Host each PDF at public/documents/coa/<reportFile> to let residents
 * open the source report (see that folder's README).
 */

export type AuditOpinion =
  'Unqualified' | 'Qualified' | 'Adverse' | 'Disclaimer';

export interface CoaDevProjects {
  planned: number;
  completed: number;
  /** completion rate as reported by COA (percent) */
  rate: number;
}

export interface CoaYear {
  year: number;
  opinion: AuditOpinion;
  mayor: string;
  auditTeamLeader?: string;
  // Audited figures, in pesos (centavo precision).
  assets: number;
  liabilities: number;
  equity: number;
  /** Total Revenue (COA Statement of Financial Performance, top line). */
  revenue: number;
  /** Total Current Operating Expenses. */
  expenses: number;
  /** Net Financial Assistance / Subsidy (added after operating result). */
  netSubsidies: number;
  /** Net gains/losses and other non-operating items. */
  netNonOperating: number;
  /** Surplus for the period = revenue - expenses + subsidies + non-operating. */
  surplus: number;
  /** Plain-language reason COA qualified the opinion. */
  opinionBasis: string;
  /** Key COA observations for the year (neutral, from the Executive Summary). */
  findings: string[];
  /** Things COA explicitly commended, where noted. */
  commended?: string[];
  /** 20% Development Fund project implementation, where COA reported it. */
  devProjects?: CoaDevProjects;
  /** What COA noted about project implementation that year. */
  projectNote?: string;
  /** A few representative funded projects named in the report (illustrative). */
  exampleProjects?: string[];
  /** PDF filename under public/documents/coa/ (optional drop-in). */
  reportFile?: string;
}

export const COA_ISSUER = 'Commission on Audit (COA)';
export const COA_SOURCE_NOTE =
  "Figures are transcribed from the Municipality of Botolan's COA Annual Audit Reports, CY 2020–2025.";

export const coaAudit: CoaYear[] = [
  {
    year: 2020,
    opinion: 'Qualified',
    mayor: 'Doris E. Maniquiz',
    assets: 866988690.88,
    liabilities: 328582499.12,
    equity: 538406191.76,
    revenue: 317388624.85,
    expenses: 348498630.05,
    netSubsidies: 54867887.11,
    netNonOperating: 0,
    surplus: 23757881.91,
    opinionBasis:
      'Asset accounts were misrecorded — assets understated by ₱11.84M, liabilities by ₱8.17M and equity by ₱3.67M (unreleased checks, inventories, and PPE booked as expenses).',
    findings: [
      'SAP-ESP COVID cash aid of ₱36.95M reached 5,684 beneficiaries, but documentation lapses and 208 flagged-ineligible recipients were noted.',
      'COVID-19 hazard pay had non-uniform rates and ₱891,627 in irregular/excessive claims, without an authorizing Sangguniang Bayan resolution.',
      'The ₱23.25M Bayanihan Grant was 100% utilized, but procurement and payment documentation gaps cast doubt on some transactions.',
    ],
    reportFile: 'Botolan-AAR-2020.pdf',
  },
  {
    year: 2021,
    opinion: 'Qualified',
    mayor: 'Doris E. Maniquiz',
    assets: 1054965680.87,
    liabilities: 391997757.86,
    equity: 662967923.01,
    revenue: 359302046.9,
    expenses: 368102153.24,
    netSubsidies: 22375600.14,
    netNonOperating: 0,
    surplus: 13575493.8,
    opinionBasis:
      'Inventory and PPE accounting errors overstated Inventories, PPE and Government Equity (net ₱3.19M inventories and ₱9.57M PPE).',
    findings: [
      'Health-frontliner hazard pay (AHDP/SRA) included a ₱45,000 excess payment with incomplete supporting documents.',
      'Disbursement vouchers, payrolls and financial reports were again submitted late, delaying the audit.',
      'Audit suspensions (₱1.02M) and disallowances (₱2.77M) remained unsettled at year-end.',
    ],
    reportFile: 'Botolan-AAR-2021.pdf',
  },
  {
    year: 2022,
    opinion: 'Qualified',
    mayor: 'Jun Omar C. Ebdane',
    assets: 1388390580.93,
    liabilities: 520351314.03,
    equity: 868039266.9,
    revenue: 498219128.21,
    expenses: 444405592.73,
    netSubsidies: 13088668.66,
    netNonOperating: 0,
    surplus: 66902204.14,
    opinionBasis:
      'Completed projects were not recorded to PPE, depreciation was missing and delivered PPE unrecognized — PPE understated by ₱9.45M and accounts payable by ₱9.62M.',
    findings: [
      '20% Development Fund: 19 of 30 planned projects were fully implemented (63%); two were delayed, with no liquidated damages imposed on contractors.',
      'NGA fund transfers of ₱166.96M were recorded and excess balances returned, but only 8 of 23 funded programs/projects were fully implemented during the year.',
    ],
    devProjects: { planned: 30, completed: 19, rate: 63 },
    projectNote:
      'Two projects were delayed, with no liquidated damages imposed on the contractors.',
    exampleProjects: [
      'Way-finder signages along the Mt. Pinatubo Trail',
      'Agri-Trading Post',
      'Multi-purpose / evacuation center',
    ],
    reportFile: 'Botolan-AAR-2022.pdf',
  },
  {
    year: 2023,
    opinion: 'Qualified',
    mayor: 'Jun Omar C. Ebdane',
    assets: 1683730852.38,
    liabilities: 642418756.72,
    equity: 1041312095.66,
    revenue: 630853130.75,
    expenses: 517080010.63,
    netSubsidies: 24698002.53,
    netNonOperating: 0,
    surplus: 138471122.65,
    opinionBasis:
      'PPE understated by ₱14.92M (unrecorded projects, over-depreciation, uncapitalized borrowing cost); plus inter-agency payable and LDRRMF transfer misstatements — net asset understatement ₱22.31M.',
    findings: [
      '20% Development Fund: 27 of 34 planned projects were completed (79.4%); some delays and incomplete project signboards were noted.',
      'Cash-advance liquidation was not fully monitored — some liquidations were as long as 403 days overdue.',
    ],
    commended: [
      'Closely monitored the granting of cash advances (COA Circular 97-002 compliance).',
      'Completed about 79% of planned 20% Development Fund projects.',
    ],
    devProjects: { planned: 34, completed: 27, rate: 79.41 },
    projectNote:
      'Some projects were delayed and several carried incomplete project signboards.',
    exampleProjects: [
      'Barangay Health Center',
      'Child Development Center II',
      'Drainage canals',
    ],
    reportFile: 'Botolan-AAR-2023.pdf',
  },
  {
    year: 2024,
    opinion: 'Qualified',
    mayor: 'Jun Omar C. Ebdane',
    auditTeamLeader: 'Melanie B. Mackay',
    assets: 1842977786.19,
    liabilities: 663906678.01,
    equity: 1179071108.18,
    revenue: 671906122.22,
    expenses: 652213504.37,
    netSubsidies: 107919720.56,
    netNonOperating: 0,
    surplus: 127612338.41,
    opinionBasis:
      'Deviations from prescribed procedures and non-compliance produced errors in several account balances, notably inventories and PPE.',
    findings: [
      'Inventory balances were unreliable: ₱37.09M of supplies was booked as outright expense and ₱1.30M of donated drugs/medicines went unrecorded, with no inventory records maintained.',
      'The reported ₱1.31B PPE carrying value could not be relied upon — no annual physical inventory, LTO registration lapses, and 10 vehicles without GSIS insurance.',
    ],
    devProjects: { planned: 25, completed: 21, rate: 84 },
    projectNote:
      'The highest completion rate in the period, though some infrastructure records remained incomplete.',
    exampleProjects: [
      'Concreting of Purok 6 Road',
      'Construction of classrooms',
      'Box culvert at Barangay Batonlapoc',
      'Asphalting of various roads',
    ],
    reportFile: 'Botolan-AAR-2024.pdf',
  },
  {
    year: 2025,
    opinion: 'Qualified',
    mayor: 'Jun Omar C. Ebdane',
    auditTeamLeader: 'Jhoanna A. Agrabio',
    assets: 2072201510.88,
    liabilities: 830629795.2,
    equity: 1241571715.68,
    revenue: 567803939.8,
    expenses: 673381821.98,
    netSubsidies: 123433685.27,
    netNonOperating: 389000,
    surplus: 18244803.09,
    opinionBasis:
      'Deviations from prescribed procedures and non-compliance produced errors in several account balances, notably Construction in Progress and cash advances.',
    findings: [
      'Construction in Progress of ₱112.45M was unreliable: a ₱1.23M discontinued project remained on the books, completion records were missing, and a road-asphalting project proceeded without an approved variation order.',
      'Cash advances showed partial compliance — accountabilities exceeded bond coverage, with delayed and unliquidated advances at year-end.',
    ],
    devProjects: { planned: 18, completed: 13, rate: 72.22 },
    projectNote:
      'Completion fell to 72%; COA flagged non-implementation-ready projects in the plan and a road-asphalting project carried out without an approved variation order.',
    reportFile: 'Botolan-AAR-2025.pdf',
  },
];

/** Most recent audited year first is often handier for "latest" callouts. */
export const coaLatest = coaAudit[coaAudit.length - 1];

/** Dev-fund project implementation rows (only years COA reported them). */
export const coaDevProjects = coaAudit
  .filter((y): y is CoaYear & { devProjects: CoaDevProjects } =>
    Boolean(y.devProjects)
  )
  .map(y => ({ year: y.year, ...y.devProjects }));

export interface CoaExpenseDetail {
  /** Personnel Services */
  ps: number;
  /** Maintenance and Other Operating Expenses */
  mooe: number;
  /** Financial Expenses (debt service) */
  financial: number;
  /** Non-Cash Expenses (depreciation, etc.) */
  nonCash: number;
}

/**
 * Audited operating expenses by category, from each year's Statement of
 * Financial Performance. The four categories foot to Current Operating
 * Expenses for the year.
 */
export const coaExpenseDetail: Record<number, CoaExpenseDetail> = {
  2020: {
    ps: 102795775.42,
    mooe: 217113186.04,
    financial: 7538136.56,
    nonCash: 21051532.03,
  },
  2021: {
    ps: 119126450.3,
    mooe: 217422628.71,
    financial: 7406688.03,
    nonCash: 24146386.2,
  },
  2022: {
    ps: 145800042.54,
    mooe: 251123853.74,
    financial: 8814253.92,
    nonCash: 38667442.53,
  },
  2023: {
    ps: 151117497.55,
    mooe: 304048819.34,
    financial: 14939590.05,
    nonCash: 46974103.69,
  },
  2024: {
    ps: 158345783.65,
    mooe: 423404710.96,
    financial: 16149130.49,
    nonCash: 54313879.27,
  },
  2025: {
    ps: 180430985.5,
    mooe: 401118682.19,
    financial: 19086731.85,
    nonCash: 72745422.44,
  },
};

/**
 * Revenue context: total operating revenue and the Share from National Taxes
 * (NTA / IRA) — the single largest revenue source every year.
 *
 * NOTE: a detailed local-tax source split is deliberately NOT published. The
 * audited "Tax Revenue" line carries a large "Taxes on Goods and Services"
 * amount in CY2023–2024 that is inconsistent with the detailed tax notes
 * (business tax ~₱10M), so a source breakdown would mislead readers.
 */
export const coaRevenue: Record<number, { total: number; nta: number }> = {
  2020: { total: 317388624.85, nta: 279134362.39 },
  2021: { total: 359302046.9, nta: 299076190 },
  2022: { total: 498219128.21, nta: 424272428.56 },
  2023: { total: 630853130.75, nta: 362620948.38 },
  2024: { total: 671906122.22, nta: 385054421.29 },
  2025: { total: 568192939.8, nta: 457211929 },
};

/**
 * Sanity check (runs once on import in dev): every year's balance sheet and
 * operating statement must foot. Guards against a transcription slip.
 */
function assertBalances(rows: CoaYear[]): void {
  for (const r of rows) {
    const bs = Math.round((r.liabilities + r.equity - r.assets) * 100) / 100;
    const op =
      Math.round(
        (r.revenue -
          r.expenses +
          r.netSubsidies +
          r.netNonOperating -
          r.surplus) *
          100
      ) / 100;
    if (bs !== 0 || op !== 0) {
      console.warn(
        `COA ${r.year}: cross-foot mismatch (balance ${bs}, operating ${op})`
      );
    }
  }
}

if (import.meta.env?.DEV) assertBalances(coaAudit);
