export type FundBasis = 'exact' | 'estimate' | 'pending';

export interface SpecialFund {
  id: string;
  name: string;
  icon: 'coins' | 'shield' | 'school';
  amount: number | null;
  amountLabel: string;
  basis: FundBasis;
  basisChip: string;
  formula: string;
  legalBasis: string;
  meaning: string;
  coaNote?: string;
  split?: {
    a: { label: string; pct: number };
    b: { label: string; pct: number };
  };
}

const NTA_2025 = 457_211_929;
const INCOME_2025 = 567_250_944;

export const specialFunds: SpecialFund[] = [
  {
    id: 'dev-fund',
    name: '20% Development Fund',
    icon: 'coins',
    amount: Math.round(NTA_2025 * 0.2),
    amountLabel: 'Set aside in 2025 (20% of the ₱457.2M NTA)',
    basis: 'exact',
    basisChip: 'Mandated minimum',
    formula: '20% of the National Tax Allotment',
    legalBasis: 'Sec. 287, RA 7160 · DBM-DOF-DILG JMC No. 1, s. 2020',
    meaning:
      'By law, at least ₱1 of every ₱5 that Botolan receives from the national government must go to local development — roads, water systems, health and other projects. For 2025 that is about ₱91.4 million reserved for projects you can see in your barangay.',
    coaNote:
      'COA found 72% of the planned 20% Development Fund projects completed in 2025 (and 84% in 2024).',
  },
  {
    id: 'ldrrmf',
    name: 'Disaster Fund (LDRRMF)',
    icon: 'shield',
    amount: Math.round(INCOME_2025 * 0.05),
    amountLabel: 'Estimated minimum (5% of ₱567.3M income)',
    basis: 'estimate',
    basisChip: 'Estimated minimum',
    formula: '≥ 5% of estimated revenue from regular sources',
    legalBasis: 'Sec. 21, RA 10121 (DRRM Act of 2010)',
    meaning:
      'At least 5% of the town’s regular income is reserved every year for disasters — preparedness, equipment and training. Of this, 30% is a Quick Response Fund that can be released immediately when a typhoon, flood or Pinatubo lahar strikes.',
    coaNote:
      'The exact appropriation is in Botolan’s LDRRMF Utilization report (FDP) and is audited yearly by COA.',
    split: {
      a: { label: 'Preparedness & mitigation', pct: 70 },
      b: { label: 'Quick Response Fund', pct: 30 },
    },
  },
  {
    id: 'sef',
    name: 'Special Education Fund (SEF)',
    icon: 'school',
    amount: null,
    amountLabel: 'From the 1% property tax — see latest filing',
    basis: 'pending',
    basisChip: 'From property tax',
    formula: 'Proceeds of the additional 1% real property tax',
    legalBasis: 'Secs. 235 & 272, RA 7160 (orig. RA 5447)',
    meaning:
      'A 1% tax added on top of basic real property tax can, by law, be spent only on public schools — classrooms, repairs, supplies and learning materials — and is managed together with the Local School Board. The exact amount depends on how much property tax is collected each year.',
    coaNote:
      'The collected and spent amounts appear in Botolan’s Report of SEF Utilization (FDP) and the BLGF Statement of Receipts & Expenditures.',
  },
];
