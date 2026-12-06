import {
  BadgeCheck,
  Download,
  Info,
  Landmark,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import SEO from '../components/SEO';
import { siteConfig } from '../config/site';
import { useReveal } from '../hooks/useReveal';
import {
  type AuditOpinion,
  type CoaExpenseDetail,
  COA_ISSUER,
  coaAudit,
  coaDevProjects,
  coaExpenseDetail,
  coaLatest,
  coaRevenue,
} from '../data/coaAudit';
import {
  dbmNta,
  dbmNtaForward,
  dbmNtaYears,
  DBM_NTA_URL,
} from '../data/dbmNta';

// Optional report PDFs: drop ANY of the year's COA PDFs in
// src/assets/coa-reports/ (original filenames are fine). The resolver below
// matches by year and picks the most useful single file for each year.
const reportModules = import.meta.glob('../assets/coa-reports/*.pdf', {
  eager: true,
  import: 'default',
}) as Record<string, string>;
const reportFiles = Object.entries(reportModules).map(([path, url]) => ({
  name: path.split('/').pop() ?? '',
  url,
}));

// Front-matter and annex parts that aren't the report proper.
const NON_REPORT =
  /transmittal|cover|flyleaf|table[_-]?of[_-]?contents|aapsi|apmt/i;

function reportForYear(
  year: number
): { url: string; label: string } | undefined {
  const forYear = reportFiles.filter(f => f.name.includes(String(year)));
  if (forYear.length === 0) return undefined;
  const combined = forYear.find(f => /audit[_-]?report/i.test(f.name));
  if (combined)
    return { url: combined.url, label: 'Download COA report (PDF)' };
  const summary = forYear.find(f => /executive[_-]?summary/i.test(f.name));
  if (summary)
    return { url: summary.url, label: 'Download executive summary (PDF)' };
  const substantive = forYear.find(f => !NON_REPORT.test(f.name));
  if (substantive)
    return { url: substantive.url, label: 'Download COA report (PDF)' };
  return undefined;
}

function peso(n: number): string {
  if (Math.abs(n) >= 1e9) return `₱${(n / 1e9).toFixed(2)}B`;
  if (Math.abs(n) >= 1e6) return `₱${(n / 1e6).toFixed(1)}M`;
  return `₱${Math.round(n).toLocaleString('en-PH')}`;
}

const OPINION_STYLE: Record<
  AuditOpinion,
  { dot: string; text: string; ring: string }
> = {
  Unqualified: {
    dot: 'bg-success-600',
    text: 'text-success-700',
    ring: 'ring-success-600/30',
  },
  Qualified: {
    dot: 'bg-warning-500',
    text: 'text-warning-700',
    ring: 'ring-warning-500/40',
  },
  Adverse: {
    dot: 'bg-error-600',
    text: 'text-error-700',
    ring: 'ring-error-600/30',
  },
  Disclaimer: {
    dot: 'bg-error-600',
    text: 'text-error-700',
    ring: 'ring-error-600/30',
  },
};

function OpinionBadge({ opinion }: { opinion: AuditOpinion }) {
  const s = OPINION_STYLE[opinion];
  return (
    <span
      className={`inline-flex items-center gap-1.5 bg-white px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${s.ring} ${s.text}`}
    >
      <span className={`h-2 w-2 rounded-full ${s.dot}`} aria-hidden="true" />
      {opinion} opinion
    </span>
  );
}

/** Inline SVG trend of audited revenue vs expenses (no animation required). */
function TrendChart() {
  const W = 720;
  const H = 300;
  const padL = 56;
  const padR = 16;
  const padT = 16;
  const padB = 36;
  const rows = coaAudit;
  const maxY = 900_000_000;
  const x = (i: number) => padL + (i * (W - padL - padR)) / (rows.length - 1);
  const y = (v: number) => padT + (1 - v / maxY) * (H - padT - padB);
  const line = (key: 'revenue' | 'expenses') =>
    rows.map((r, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(r[key])}`).join(' ');
  const gridY = [0, 225_000_000, 450_000_000, 675_000_000, 900_000_000];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-label="Audited revenue versus expenses, 2020 to 2025, in pesos"
    >
      {gridY.map(g => (
        <g key={g}>
          <line
            x1={padL}
            x2={W - padR}
            y1={y(g)}
            y2={y(g)}
            stroke="#dbe3ef"
            strokeWidth={1}
          />
          <text
            x={padL - 8}
            y={y(g) + 4}
            textAnchor="end"
            className="fill-gray-400"
            style={{ fontSize: 11 }}
          >
            {g === 0 ? '0' : `${g / 1e6}M`}
          </text>
        </g>
      ))}
      {rows.map((r, i) => (
        <text
          key={r.year}
          x={x(i)}
          y={H - 12}
          textAnchor="middle"
          className="fill-gray-500"
          style={{ fontSize: 12 }}
        >
          {r.year}
        </text>
      ))}
      <path
        d={line('expenses')}
        fill="none"
        stroke="#c8102e"
        strokeWidth={2.5}
      />
      <path
        d={line('revenue')}
        fill="none"
        stroke="#0b4fd9"
        strokeWidth={2.5}
      />
      {rows.map((r, i) => (
        <g key={`pt-${r.year}`}>
          <circle cx={x(i)} cy={y(r.expenses)} r={3.5} fill="#c8102e" />
          <circle cx={x(i)} cy={y(r.revenue)} r={3.5} fill="#0b4fd9" />
        </g>
      ))}
    </svg>
  );
}

function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="border border-gray-200 bg-white p-4">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-gray-500">
        {label}
      </p>
      <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-gray-500">{sub}</p>}
    </div>
  );
}

/** Show a negative amount as (₱X.XM), positive as ₱X.XM. */
function pesoSigned(n: number): string {
  return n < 0 ? `(${peso(Math.abs(n))})` : peso(n);
}

/**
 * The COA Statement of Financial Performance bridge for the latest year:
 * Revenue − Expenses = operating result, then + Net Subsidy (+ non-operating)
 * = Surplus for the year. Mirrors how audits.bettergov.ph presents the data.
 */
function IncomeBridge() {
  const y = coaLatest;
  const operating = y.revenue - y.expenses;
  const rows: {
    label: string;
    value: string;
    kind: 'base' | 'result' | 'total';
  }[] = [
    { label: 'Revenue', value: peso(y.revenue), kind: 'base' },
    { label: 'less  Expenses', value: `(${peso(y.expenses)})`, kind: 'base' },
    {
      label: 'Result from operations',
      value: pesoSigned(operating),
      kind: 'result',
    },
    {
      label: 'add  Net national subsidy',
      value: peso(y.netSubsidies),
      kind: 'base',
    },
    ...(y.netNonOperating
      ? [
          {
            label: 'add  Net non-operating',
            value: peso(y.netNonOperating),
            kind: 'base' as const,
          },
        ]
      : []),
    { label: `Surplus for ${y.year}`, value: peso(y.surplus), kind: 'total' },
  ];
  return (
    <div className="mt-8 border border-gray-200 bg-white p-5">
      <h2 className="font-display text-lg font-bold text-gray-900">
        How the {y.year} surplus is reached
      </h2>
      <p className="mt-1 max-w-3xl text-sm text-gray-600">
        Botolan&rsquo;s own revenue did not cover its expenses in {y.year}. The
        national government&rsquo;s financial subsidy closed the gap, leaving an
        audited surplus. This is the Statement of Financial Performance, the way
        COA presents it.
      </p>
      <dl className="mt-4 max-w-md divide-y divide-gray-100 border border-gray-200">
        {rows.map(r => (
          <div
            key={r.label}
            className={
              'flex items-center justify-between px-4 py-2.5 text-sm ' +
              (r.kind === 'total'
                ? 'bg-primary-50 font-bold text-gray-900'
                : r.kind === 'result'
                  ? 'bg-gray-50 font-semibold text-gray-800'
                  : 'text-gray-700')
            }
          >
            <dt>{r.label}</dt>
            <dd className="font-mono tabular-nums">{r.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-gray-500">
        A deficit from operations shown in (parentheses) is normal for
        Philippine LGUs, which rely on the National Tax Allotment and national
        subsidies. Figures match the BetterGov COA audit portal.
      </p>
    </div>
  );
}

const EXP_CATS: {
  key: keyof CoaExpenseDetail;
  label: string;
  color: string;
}[] = [
  { key: 'mooe', label: 'MOOE (operations)', color: '#0b4fd9' },
  { key: 'ps', label: 'Personnel', color: '#35b0ff' },
  { key: 'nonCash', label: 'Depreciation', color: '#8294ae' },
  { key: 'financial', label: 'Debt service', color: '#c8102e' },
];

function ExpenseBreakdown() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const rows = coaAudit.map(y => {
    const d = coaExpenseDetail[y.year];
    const total = d.ps + d.mooe + d.financial + d.nonCash;
    return { year: y.year, d, total };
  });
  return (
    <div ref={ref} className="mt-8 border border-gray-200 bg-white p-5">
      <h2 className="font-display text-lg font-bold text-gray-900">
        Where the money goes — expenses by category
      </h2>
      <p className="mt-1 max-w-3xl text-sm text-gray-600">
        Audited operating expenses. MOOE — the day-to-day cost of running
        services — is the largest category and has grown the fastest; personnel
        costs rise steadily, while debt service has climbed from borrowing.
      </p>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
        {EXP_CATS.map(c => (
          <span key={c.key} className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-4"
              style={{ background: c.color }}
              aria-hidden="true"
            />
            {c.label}
          </span>
        ))}
      </div>
      <div className="mt-4 space-y-2">
        {rows.map((r, i) => (
          <div key={r.year} className="flex items-center gap-3">
            <span className="w-9 shrink-0 font-mono text-xs text-gray-500">
              {r.year}
            </span>
            <div
              className="flex h-5 flex-1 origin-left overflow-hidden border border-gray-200 motion-reduce:transition-none"
              role="img"
              aria-label={`${r.year}: MOOE ${peso(r.d.mooe)}, personnel ${peso(
                r.d.ps
              )}, depreciation ${peso(r.d.nonCash)}, debt service ${peso(
                r.d.financial
              )}`}
              style={{
                transform: shown ? 'scaleX(1)' : 'scaleX(0)',
                transition: `transform 0.7s ease-out ${i * 70}ms`,
              }}
            >
              {EXP_CATS.map(c => (
                <div
                  key={c.key}
                  style={{
                    width: `${(r.d[c.key] / r.total) * 100}%`,
                    background: c.color,
                  }}
                />
              ))}
            </div>
            <span className="w-16 shrink-0 text-right text-xs font-semibold text-gray-700">
              {peso(r.total)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DevProjectCard({ d }: { d: (typeof coaDevProjects)[number] }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-gray-900">CY {d.year}</span>
        <span className="text-sm font-bold text-primary-700">{d.rate}%</span>
      </div>
      <div
        className="mt-2 h-2 w-full bg-gray-100"
        role="img"
        aria-label={`${d.completed} of ${d.planned} projects completed`}
      >
        <div
          className="h-2 bg-primary-600 motion-reduce:transition-none"
          style={{
            width: shown ? `${Math.min(100, d.rate)}%` : '0%',
            transition: 'width 0.9s ease-out',
          }}
        />
      </div>
      <p className="mt-2 text-xs text-gray-600">
        {d.completed} of {d.planned} planned projects completed
      </p>
    </div>
  );
}

export default function AuditedFinances() {
  const years = [...coaAudit].reverse(); // latest first for the cards

  return (
    <>
      <SEO
        title="Audited Finances"
        description={`Independently audited finances of ${siteConfig.name}, from the Commission on Audit (COA) Annual Audit Reports, 2020–2025.`}
        keywords={`${siteConfig.shortName} COA audit, audited financial statements, audit opinion, transparency`}
      />
      <Section className="p-3 mb-12">
        <Breadcrumbs
          className="mb-8"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Transparency', href: '/transparency' },
            { label: 'Audited Finances' },
          ]}
        />

        <span className="bb-kicker">Transparency · Commission on Audit</span>
        <Heading level={1} className="mt-2">
          Audited Finances
        </Heading>
        <Text className="mt-2 max-w-3xl text-gray-700">
          These figures are not self-reported. They come from the{' '}
          <strong>{COA_ISSUER}</strong> Annual Audit Reports for{' '}
          {siteConfig.name}, Calendar Years 2020–2025 — the independent national
          auditor's own examination of the municipality's books.
        </Text>

        {/* What a qualified opinion means */}
        <div className="mt-6 flex items-start gap-3 border border-gray-200 bg-gray-50 p-4">
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-primary-700"
            aria-hidden="true"
          />
          <div className="text-sm text-gray-700">
            <p className="font-semibold text-gray-900">
              What a “qualified” opinion means
            </p>
            <p className="mt-1">
              COA gave Botolan a <strong>qualified opinion every year</strong>{' '}
              from 2020 to 2025. A qualified opinion means the financial
              statements are fairly presented <em>except for</em> specific,
              correctable accounting errors — most of them the same recurring
              bookkeeping issues (infrastructure not recorded properly,
              inventories booked as expenses, late liquidations). It is{' '}
              <strong>not</strong> an “adverse” or “disclaimer” opinion, which
              are the serious ones. It is the most common result for Philippine
              LGUs.
            </p>
          </div>
        </div>

        {/* Latest-year stats */}
        <div className="mt-8">
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp
              className="h-4 w-4 text-primary-700"
              aria-hidden="true"
            />
            <h2 className="font-display text-lg font-bold text-gray-900">
              Latest audited year — {coaLatest.year}
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat label="Total assets" value={peso(coaLatest.assets)} />
            <Stat label="Revenue" value={peso(coaLatest.revenue)} />
            <Stat label="Expenses" value={peso(coaLatest.expenses)} />
            <Stat
              label="Surplus"
              value={peso(coaLatest.surplus)}
              sub="After national subsidy"
            />
          </div>
        </div>

        {/* How the surplus is reached — the COA Statement of Financial
            Performance bridge (revenue → surplus). */}
        <IncomeBridge />

        {/* Trend chart */}
        <div className="mt-8 border border-gray-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-gray-900">
              Audited revenue vs expenses, 2020–2025
            </h2>
            <div className="flex items-center gap-4 text-xs text-gray-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-4 bg-primary-600" /> Revenue
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-4 bg-error-600" /> Expenses
              </span>
            </div>
          </div>
          <div className="mt-4">
            <TrendChart />
          </div>
          <p className="mt-2 text-xs text-gray-500">
            In several years — including {coaLatest.year} — expenses run above
            Botolan&rsquo;s own revenue; the national subsidy (shown in the
            bridge above) is what carries the town to an audited surplus of{' '}
            {peso(coaLatest.surplus)}.
          </p>
        </div>

        {/* Expenses by category */}
        <ExpenseBreakdown />

        {/* Revenue — NTA dependence + DBM COMPASS reconciliation */}
        <div className="mt-8 border border-gray-200 bg-primary-50 p-5">
          <div className="flex items-start gap-3">
            <Landmark
              className="mt-0.5 h-5 w-5 shrink-0 text-primary-700"
              aria-hidden="true"
            />
            <div className="text-sm text-gray-700">
              <p className="font-semibold text-gray-900">
                The town runs mostly on the National Tax Allotment
              </p>
              <p className="mt-1">
                The Share from National Taxes (NTA, formerly the IRA) is the
                single largest source of revenue every year — rising from{' '}
                {peso(coaRevenue[2020].nta)} in 2020 to{' '}
                {peso(coaRevenue[2025].nta)} in 2025. Local taxes, fees and
                other income make up the remainder. (A detailed local-tax split
                isn&rsquo;t shown — the audited tax line carries a
                classification inconsistency in 2023–2024.)
              </p>
              <p className="mt-2">
                <strong>Reconciled with the source:</strong> every year&rsquo;s
                NTA matches the official <strong>DBM COMPASS</strong> allocation
                and the COA audit to the peso. The audited figures above add a
                small share of other national taxes on top of the pure NTA, so
                they run a few thousand pesos above the DBM allocation in
                2022–2024.
              </p>
            </div>
          </div>
          <div className="mt-4 border-t border-primary-200 pt-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary-700">
              DBM-approved NTA allocation
            </p>
            <div className="mt-2 grid grid-cols-3 gap-x-3 gap-y-2 sm:grid-cols-6">
              {dbmNtaYears.map(y => (
                <div key={y}>
                  <p className="text-xs text-gray-500">
                    {y}
                    {dbmNtaForward.includes(y) && (
                      <span className="text-primary-700"> · upcoming</span>
                    )}
                  </p>
                  <p className="text-sm font-bold text-gray-900">
                    {peso(dbmNta[y])}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-500">
              Source:{' '}
              <a
                href={DBM_NTA_URL}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 hover:text-primary-700"
              >
                DBM COMPASS
              </a>
              . 2026–2027 are approved allocations for the years ahead.
            </p>
          </div>
        </div>

        {/* 20% Development Fund projects */}
        {coaDevProjects.length > 0 && (
          <div className="mt-8">
            <h2 className="font-display text-lg font-bold text-gray-900">
              Development projects (20% Development Fund)
            </h2>
            <p className="mt-1 max-w-3xl text-sm text-gray-600">
              COA-verified implementation of the municipality's planned
              development projects, where reported.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {coaDevProjects.map(d => (
                <DevProjectCard key={d.year} d={d} />
              ))}
            </div>
          </div>
        )}

        {/* Per-year detail */}
        <div className="mt-10">
          <h2 className="font-display text-lg font-bold text-gray-900">
            Year-by-year audit results
          </h2>
          <div className="mt-4 space-y-4">
            {years.map(y => {
              const report = reportForYear(y.year);
              return (
                <article
                  key={y.year}
                  className="border border-gray-200 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-3">
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-xl font-bold text-gray-900">
                        {y.year}
                      </h3>
                      <OpinionBadge opinion={y.opinion} />
                    </div>
                    {report ? (
                      <a
                        href={report.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-700 underline underline-offset-2 hover:text-primary-900"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        {report.label}
                      </a>
                    ) : (
                      <span className="text-xs text-gray-500">
                        Report PDF not yet posted
                      </span>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-4 lg:grid-cols-7">
                    {(
                      [
                        ['Assets', y.assets],
                        ['Liabilities', y.liabilities],
                        ['Equity', y.equity],
                        ['Revenue', y.revenue],
                        ['Expenses', y.expenses],
                        ['Net subsidy', y.netSubsidies],
                        ['Surplus', y.surplus],
                      ] as const
                    ).map(([k, v]) => (
                      <div key={k}>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                          {k}
                        </p>
                        <p className="font-semibold text-gray-900">{peso(v)}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Why the opinion was qualified
                    </p>
                    <p className="mt-1 text-sm text-gray-700">
                      {y.opinionBasis}
                    </p>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Key audit observations
                    </p>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-gray-700">
                      {y.findings.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>

                  {y.commended && y.commended.length > 0 && (
                    <div className="mt-4 flex items-start gap-2 bg-success-50 p-3">
                      <BadgeCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-success-700"
                        aria-hidden="true"
                      />
                      <div className="text-sm text-gray-700">
                        <p className="font-semibold text-success-700">
                          COA commended
                        </p>
                        <ul className="mt-1 list-disc space-y-0.5 pl-5">
                          {y.commended.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  <p className="mt-4 text-xs text-gray-500">
                    Mayor of record: {y.mayor}
                    {y.auditTeamLeader
                      ? ` · Audit Team Leader: ${y.auditTeamLeader}`
                      : ''}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Source */}
        <div className="mt-10 flex items-start gap-3 border border-gray-200 bg-gray-50 p-5">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-gray-500"
            aria-hidden="true"
          />
          <div className="text-sm text-gray-700">
            <p className="font-semibold text-gray-900">Source</p>
            <p className="mt-1">
              Figures are transcribed from the {COA_ISSUER} Annual Audit Reports
              for the Municipality of {siteConfig.shortName}, CY 2020–2025
              (Executive Summary financial highlights and the Independent
              Auditor's Report). COA Annual Audit Reports are public documents.
              Where a report PDF is posted above, you can open the original.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
