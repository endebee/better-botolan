import { useEffect, useMemo, useState } from 'react';
import {
  Baby,
  ExternalLink,
  GraduationCap,
  Landmark,
  Layers,
  Ruler,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
  Vote,
} from 'lucide-react';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import SEO from '../components/SEO';
import { barangays, POPULATION_TOTAL_2020 } from '../data/barangays';
import {
  ageBrackets,
  ageGroups,
  dependencyRatio2015,
  educationStats,
  medianAge2015,
  populationHistory,
  povertyIncidence,
  voters2019,
  voterRegistration,
} from '../data/statistics';
import { siteConfig } from '../config/site';
import { useReveal } from '../hooks/useReveal';

const fmt = new Intl.NumberFormat('en-PH');

// Municipal totals (PSA).
const POP_2015 = 57707;
const POP_2024 = 70340; // 2024 POPCEN municipal count
const MEDIAN_AGE_2015 = 23.85;
const HOUSEHOLDS_2015 = 13702;
const AVG_HH_2015 = 4.21;
const GROWTH_2015_2020 = 3.11; // PSA annualized

const trend = populationHistory;

// Growth 2020 -> 2024.
const growthTotal =
  ((POP_2024 - POPULATION_TOTAL_2020) / POPULATION_TOTAL_2020) * 100;
const growthAnnual =
  (Math.pow(POP_2024 / POPULATION_TOTAL_2020, 1 / 4) - 1) * 100;

function reduceMotion() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );
}

function useRevealed() {
  const [shown, setShown] = useState(() => reduceMotion());
  useEffect(() => {
    if (shown) return;
    const r = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(r);
  }, [shown]);
  return shown;
}

function CountUp({
  value,
  format = (n: number) => fmt.format(Math.round(n)),
  duration = 1000,
}: {
  value: number;
  format?: (n: number) => string;
  duration?: number;
}) {
  const animate = !reduceMotion();
  const [display, setDisplay] = useState(animate ? 0 : value);
  useEffect(() => {
    if (!animate) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      setDisplay(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, animate, duration]);
  return <>{format(animate ? display : value)}</>;
}

interface Tile {
  label: string;
  value: React.ReactNode;
  icon: typeof Users;
  accent: string;
}

const tiles: Tile[] = [
  {
    label: 'Population (2024)',
    value: <CountUp value={POP_2024} />,
    icon: Users,
    accent: '#2563eb',
  },
  {
    label: 'Growth 2020–24',
    value: `+${growthTotal.toFixed(1)}%`,
    icon: TrendingUp,
    accent: '#16a34a',
  },
  { label: 'Barangays', value: '31', icon: Layers, accent: '#7c3aed' },
  {
    label: 'Land area',
    value: '735.28 km²',
    icon: Ruler,
    accent: '#0891b2',
  },
  { label: 'Density', value: '96 / km²', icon: Sparkles, accent: '#ea580c' },
  { label: 'Income class', value: '1st', icon: Landmark, accent: '#d97706' },
];

/** Simple animated area chart for the population trend. */
function PopulationChart() {
  const shown = useRevealed();
  const years = trend.map(t => t.year);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const maxV = Math.max(...trend.map(t => t.value)) * 1.08;
  const X = (y: number) => 8 + ((y - minYear) / (maxYear - minYear)) * 84;
  const Y = (v: number) => 50 - (v / maxV) * 40;
  const line = trend.map(t => `${X(t.year)},${Y(t.value)}`).join(' ');
  const area = `${X(minYear)},50 ${line} ${X(maxYear)},50`;
  const d = 'M ' + trend.map(t => `${X(t.year)} ${Y(t.value)}`).join(' L ');
  const labelYears = new Set([minYear, 1990, 2010, maxYear]);
  const first = trend[0];
  const last = trend[trend.length - 1];

  return (
    <svg
      viewBox="0 0 100 60"
      className="w-full"
      role="img"
      aria-label="Population over time, 1960 to 2024"
    >
      <defs>
        <linearGradient id="popFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b4fd9" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0b4fd9" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={area}
        fill="url(#popFill)"
        style={{
          opacity: shown ? 1 : 0,
          transition: 'opacity 0.8s ease-out 0.3s',
        }}
      />
      <path
        d={d}
        fill="none"
        stroke="#0b4fd9"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={shown ? 0 : 1}
        style={{ transition: 'stroke-dashoffset 1.2s ease-out' }}
      />
      {trend.map((t, i) => (
        <circle
          key={t.year}
          cx={X(t.year)}
          cy={Y(t.value)}
          r="1.3"
          fill="#fff"
          stroke="#0b4fd9"
          strokeWidth="1"
          style={{
            opacity: shown ? 1 : 0,
            transition: `opacity 0.4s ease-out ${0.4 + i * 0.08}s`,
          }}
        />
      ))}
      {[first, last].map(t => (
        <text
          key={`v${t.year}`}
          x={X(t.year)}
          y={Y(t.value) - 3}
          textAnchor="middle"
          fontSize="3.2"
          fontWeight="700"
          fill="#0c1b33"
        >
          {fmt.format(t.value)}
        </text>
      ))}
      {trend
        .filter(t => labelYears.has(t.year))
        .map(t => (
          <text
            key={`y${t.year}`}
            x={X(t.year)}
            y="57"
            textAnchor="middle"
            fontSize="3"
            fill="#64748b"
          >
            {t.year}
          </text>
        ))}
    </svg>
  );
}

function Insight({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-[var(--bb-shadow-card)]">
      <span className="mt-0.5 shrink-0 text-primary-600">{icon}</span>
      <p className="text-sm leading-relaxed text-gray-700">{children}</p>
    </div>
  );
}

function AgeStructure() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const max = Math.max(...ageBrackets.map(b => b.value));
  const pct = (n: number) => Math.round((n / ageGroups.total) * 100);
  const groups = [
    { label: 'Children (0–14)', v: ageGroups.children },
    { label: 'Working age (15–64)', v: ageGroups.working },
    { label: 'Elderly (65+)', v: ageGroups.elderly },
  ];
  return (
    <div
      ref={ref}
      className="mt-6 border border-gray-200 bg-white p-5 shadow-[var(--bb-shadow-card)]"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Baby className="h-5 w-5 text-primary-600" aria-hidden="true" />
        <h2 className="font-display text-xl font-bold text-gray-900">
          A young town
        </h2>
        <span className="bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-600">
          2015 Census
        </span>
      </div>
      <p className="mt-1.5 max-w-2xl text-sm text-gray-600">
        Botolan&rsquo;s median age is {medianAge2015}. More than half the town
        is under 25, and for every 100 working-age residents there are about{' '}
        {Math.round(dependencyRatio2015)} dependents — children and elderly.
      </p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {groups.map(g => (
          <div key={g.label} className="border border-gray-200 bg-gray-50 p-3">
            <div className="font-display text-2xl font-bold text-gray-900">
              {pct(g.v)}%
            </div>
            <div className="text-xs text-gray-500">{g.label}</div>
            <div className="text-xs text-gray-500">{fmt.format(g.v)}</div>
          </div>
        ))}
      </div>
      <div className="mt-5 space-y-1">
        {ageBrackets.map((b, i) => (
          <div key={b.label} className="flex items-center gap-2">
            <span className="w-11 shrink-0 text-right font-mono text-[11px] text-gray-500">
              {b.label}
            </span>
            <div className="h-3.5 flex-1 bg-gray-100">
              <div
                className="h-full bg-primary-500 motion-reduce:transition-none"
                style={{
                  width: shown ? `${(b.value / max) * 100}%` : '0%',
                  transition: `width 0.8s ease-out ${i * 45}ms`,
                }}
              />
            </div>
            <span className="w-12 shrink-0 text-right text-[11px] text-gray-600">
              {fmt.format(b.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EducationPanel() {
  const e = educationStats;
  return (
    <div className="mt-6 border border-gray-200 bg-white p-5 shadow-[var(--bb-shadow-card)]">
      <div className="flex items-center gap-2">
        <GraduationCap
          className="h-5 w-5 text-primary-600"
          aria-hidden="true"
        />
        <h2 className="font-display text-xl font-bold text-gray-900">
          Schools in Botolan
        </h2>
      </div>
      <p className="mt-1.5 max-w-2xl text-sm text-gray-600">
        {e.total} schools serve the town — {e.public} public and {e.private}{' '}
        private.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {e.byLevel.map(l => (
          <div key={l.level} className="border border-gray-200 bg-gray-50 p-3">
            <div className="font-display text-2xl font-bold text-gray-900">
              {l.count}
            </div>
            <div className="text-xs text-gray-500">{l.level}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PovertyPanel() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const latest = povertyIncidence[povertyIncidence.length - 1];
  const peak = povertyIncidence.find(p => p.year === 2021);
  const max = Math.max(...povertyIncidence.map(p => p.value));
  return (
    <div
      ref={ref}
      className="mt-6 border border-gray-200 bg-white p-5 shadow-[var(--bb-shadow-card)]"
    >
      <div className="flex items-center gap-2">
        <TrendingDown className="h-5 w-5 text-primary-600" aria-hidden="true" />
        <h2 className="font-display text-xl font-bold text-gray-900">
          Poverty incidence
        </h2>
      </div>
      <p className="mt-1.5 max-w-2xl text-sm text-gray-600">
        The share of residents living below the poverty line. It rose to{' '}
        {peak?.value}% in 2021 during the pandemic, then eased to {latest.value}
        % in {latest.year}.
      </p>
      <div className="mt-4 flex items-end gap-2">
        {povertyIncidence.map((p, i) => (
          <div key={p.year} className="flex flex-1 flex-col items-center gap-1">
            <span className="text-[11px] font-semibold text-gray-700">
              {p.value}%
            </span>
            <div className="flex h-24 w-full items-end">
              <div
                className="w-full bg-primary-500 motion-reduce:transition-none"
                style={{
                  height: shown ? `${(p.value / max) * 100}%` : '0%',
                  transition: `height 0.8s ease-out ${i * 60}ms`,
                }}
              />
            </div>
            <span className="text-[11px] text-gray-500">{p.year}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VotersPanel() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const latest = voterRegistration[voterRegistration.length - 1];
  const base =
    voterRegistration.find(v => v.year === 2019) ?? voterRegistration[0];
  const growth = latest.total - base.total;
  const growthPct = (growth / base.total) * 100;
  const malePct = Math.round((voters2019.male / voters2019.total) * 100);
  const femalePct = 100 - malePct;
  const max = Math.max(...voterRegistration.map(v => v.total));
  return (
    <div
      ref={ref}
      className="mt-6 border border-gray-200 bg-white p-5 shadow-[var(--bb-shadow-card)]"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Vote className="h-5 w-5 text-primary-600" aria-hidden="true" />
        <h2 className="font-display text-xl font-bold text-gray-900">
          Registered voters
        </h2>
        <span className="bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-600">
          {latest.year} · COMELEC
        </span>
      </div>
      <p className="mt-1.5 max-w-2xl text-sm text-gray-600">
        For the {latest.year} elections Botolan had{' '}
        <strong className="font-semibold text-gray-900">
          {fmt.format(latest.total)}
        </strong>{' '}
        registered voters — up {fmt.format(growth)} ({growthPct.toFixed(1)}%)
        since 2019. The electorate has grown at every election since 2016.
      </p>

      {/* Registration trend */}
      <div className="mt-4 grid grid-cols-4 gap-2">
        {voterRegistration.map((v, i) => (
          <div key={v.year} className="flex flex-col items-center gap-1">
            <span className="text-[11px] font-semibold text-gray-700">
              {fmt.format(v.total)}
            </span>
            <div className="flex h-20 w-full items-end">
              <div
                className="w-full bg-primary-500 motion-reduce:transition-none"
                style={{
                  height: shown ? `${(v.total / max) * 100}%` : '0%',
                  transition: `height 0.8s ease-out ${i * 70}ms`,
                }}
              />
            </div>
            <span className="text-[11px] text-gray-500">{v.year}</span>
          </div>
        ))}
      </div>

      {/* Sex split — last year COMELEC published one */}
      <div className="mt-4 border-t border-gray-100 pt-3">
        <div className="flex items-center justify-between text-xs text-gray-600">
          <span>
            <strong className="font-semibold text-gray-900">{malePct}%</strong>{' '}
            men · {fmt.format(voters2019.male)}
          </span>
          <span>
            <strong className="font-semibold text-gray-900">
              {femalePct}%
            </strong>{' '}
            women · {fmt.format(voters2019.female)}
          </span>
        </div>
        <div
          className="mt-1.5 flex h-2.5 overflow-hidden"
          role="img"
          aria-label={`${malePct}% men, ${femalePct}% women (2019 breakdown)`}
        >
          <div className="bg-primary-600" style={{ width: `${malePct}%` }} />
          <div className="bg-primary-300" style={{ width: `${femalePct}%` }} />
        </div>
        <p className="mt-1.5 text-[11px] text-gray-500">
          Women have slightly outnumbered men on the voter roll. The sex
          breakdown shown is from 2019 — the last year COMELEC published a
          per-municipality split.
        </p>
      </div>
    </div>
  );
}

export default function Statistics() {
  const topBarangays = useMemo(
    () =>
      [...barangays]
        .sort((a, b) => b.population2020 - a.population2020)
        .slice(0, 10),
    []
  );
  const topMax = topBarangays[0]?.population2020 ?? 1;
  const topShare =
    ((topBarangays[0]?.population2020 ?? 0) / POPULATION_TOTAL_2020) * 100;
  const shown = useRevealed();

  return (
    <>
      <SEO
        title="Statistics"
        description={`Population and key statistics for ${siteConfig.name}, Zambales, from PSA census data.`}
        keywords={`${siteConfig.shortName} statistics, population, census, Zambales`}
      />
      <Section className="p-3 mb-12">
        <Breadcrumbs
          className="mb-8"
          items={[{ label: 'Home', href: '/' }, { label: 'Statistics' }]}
        />

        <SectionHeading
          level={1}
          kicker="Data"
          title={`${siteConfig.shortName} at a glance`}
          description="Key figures for the municipality — who lives here, how the town is changing, and the conditions residents face. From the Philippine Statistics Authority, COMELEC, and PSA poverty estimates."
        />

        {/* Tiles */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {tiles.map(t => {
            const Icon = t.icon;
            return (
              <div
                key={t.label}
                className="rounded-2xl border border-gray-200 bg-white p-4 shadow-[var(--bb-shadow-card)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div
                  className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg text-white"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${t.accent}, ${t.accent}b0)`,
                  }}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="text-xs text-gray-500">{t.label}</div>
                <div className="mt-0.5 font-display text-2xl font-bold text-gray-900">
                  {t.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* Interpretation */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Insight icon={<TrendingUp className="h-5 w-5" aria-hidden="true" />}>
            Botolan has added about{' '}
            <strong>{fmt.format(POP_2024 - POP_2015)} residents</strong> since
            2015 — but growth is <strong>slowing</strong>: {GROWTH_2015_2020}% a
            year from 2015–2020, down to about {growthAnnual.toFixed(1)}% a year
            from 2020–2024.
          </Insight>
          <Insight icon={<Users className="h-5 w-5" aria-hidden="true" />}>
            It&rsquo;s a <strong>young town</strong> — a median age of about{' '}
            {MEDIAN_AGE_2015} (2015) — with {fmt.format(HOUSEHOLDS_2015)}{' '}
            households averaging {AVG_HH_2015} members each.
          </Insight>
          <Insight icon={<Layers className="h-5 w-5" aria-hidden="true" />}>
            People are <strong>unevenly spread</strong>: about{' '}
            {topShare.toFixed(0)}% live in {topBarangays[0]?.name} alone, while
            many of the 31 barangays have fewer than 2,000 residents.
          </Insight>
        </div>

        {/* Charts */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-[var(--bb-shadow-card)]">
            <div className="mb-1 flex items-center gap-2">
              <TrendingUp
                className="h-5 w-5 text-primary-600"
                aria-hidden="true"
              />
              <h2 className="font-display text-xl font-bold text-gray-900">
                Population over time
              </h2>
            </div>
            <p className="mb-4 text-sm text-gray-500">
              {fmt.format(POP_2015)} in 2015 → {fmt.format(POP_2024)} in 2024.
            </p>
            <PopulationChart />
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-[var(--bb-shadow-card)]">
            <h2 className="mb-5 font-display text-xl font-bold text-gray-900">
              Largest barangays (2020)
            </h2>
            <div className="space-y-2.5">
              {topBarangays.map((b, i) => {
                const rankColor =
                  i === 0
                    ? '#2563eb'
                    : i === 1
                      ? '#3b82f6'
                      : i === 2
                        ? '#60a5fa'
                        : '#cbd5e1';
                return (
                  <div key={b.slug}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-700">
                        <span className="mr-1 inline-block w-5 text-gray-500">
                          {i + 1}.
                        </span>
                        {b.name}
                      </span>
                      <span className="text-gray-900">
                        {fmt.format(b.population2020)}
                      </span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: shown
                            ? `${(b.population2020 / topMax) * 100}%`
                            : '0%',
                          background: rankColor,
                          transition: `width 0.9s ease-out ${i * 60}ms`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* A young town — age structure */}
        <AgeStructure />

        {/* Schools */}
        <EducationPanel />

        {/* Poverty incidence */}
        <PovertyPanel />

        {/* Registered voters */}
        <VotersPanel />

        <p className="mt-8 text-xs text-gray-500">
          Sources: Philippine Statistics Authority — Census (population history,
          2015 age structure, 2024 POPCEN headcount) and official poverty
          estimates (2006–2023); COMELEC registered voters (2016–2025 — 2016 and
          2019 via PhilAtlas, 2022 and 2025 via the COMELEC Transparency / Media
          Server); and this portal&rsquo;s own school directory. Census figures
          are via{' '}
          <a
            href="https://www.philatlas.com/luzon/r03/zambales/botolan.html"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-0.5 underline hover:text-primary-700"
          >
            PhilAtlas
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
          . The latest official headcount is the 2024 POPCEN municipal total;
          the age breakdown is from the 2015 Census (the most recent published),
          and barangay-level 2024 data is not yet fully released.
        </p>
      </Section>
    </>
  );
}
