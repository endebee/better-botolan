import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import MuniComparison from './MuniComparison';
import MuniProfileModal from './MuniProfileModal';
import { ArrowRight, Building2, Info, MapPin, Star } from 'lucide-react';
import {
  zambalesGeoBounds,
  zambalesMuniShapes,
} from '../../data/zambalesMunicipalitiesGeo';
import {
  getMuni,
  zambalesMunicipalities,
  ZAMBALES_MUNI_COUNT,
  ZAMBALES_POP_2024,
} from '../../data/zambalesMunicipalities';
import { getMuniProfile } from '../../data/zambalesMuniProfiles';
import {
  districts,
  getDistrict,
  getDistrictMeta,
  type DistrictId,
} from '../../data/zambalesDistricts';
import { useReveal } from '../../hooks/useReveal';

const fmt = new Intl.NumberFormat('en-PH');

const ordinal = (n: number): string => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

/* ---- projection ---- */
const { minLon, minLat, maxLon, maxLat } = zambalesGeoBounds;
const COS = Math.cos((((minLat + maxLat) / 2) * Math.PI) / 180);
const PROJ_W = (maxLon - minLon) * COS;
const PROJ_H = maxLat - minLat;
const TARGET_W = 1000;
const SCALE = TARGET_W / PROJ_W;
const VIEW_H = Math.round(PROJ_H * SCALE);
const xy = (lon: number, lat: number): [number, number] => [
  Math.round((lon - minLon) * COS * SCALE * 10) / 10,
  Math.round((maxLat - lat) * SCALE * 10) / 10,
];

/* ---- choropleth buckets (by 2024 population) ---- */
type Bucket = { max: number; fill: string; dark: boolean; label: string };
const BUCKETS: Bucket[] = [
  { max: 30000, fill: '#c3d3f2', dark: true, label: '< 30k' },
  { max: 45000, fill: '#8fb0ea', dark: true, label: '30–45k' },
  { max: 60000, fill: '#4f7fe0', dark: false, label: '45–60k' },
  { max: 90000, fill: '#1f54c4', dark: false, label: '60–90k' },
  { max: Infinity, fill: '#08286e', dark: false, label: '90k +' },
];
function bucketFor(pop: number): Bucket {
  return BUCKETS.find(b => pop < b.max) ?? BUCKETS[BUCKETS.length - 1];
}

const DISTRICT_FILL: Record<DistrictId, string> = {
  1: districts[0].fill,
  2: districts[1].fill,
};

const SHAPES = zambalesMuniShapes.map(s => {
  let d = '';
  for (const ring of s.rings) {
    ring.forEach(([lon, lat], i) => {
      const [x, y] = xy(lon, lat);
      d += `${i === 0 ? 'M' : 'L'}${x},${y}`;
    });
    d += 'Z';
  }
  const [lx, ly] = xy(s.label[0], s.label[1]);
  const demo = getMuni(s.slug);
  return {
    slug: s.slug,
    name: s.name,
    isCity: s.isCity,
    d,
    lx,
    ly,
    pop: demo?.population2024 ?? 0,
  };
});

const BOTOLAN = SHAPES.find(s => s.slug === 'botolan');

type ViewMode = 'population' | 'districts';
type Tip = { x: number; y: number; slug: string } | null;

export default function ZambalesMap() {
  const [active, setActive] = useState<string>('botolan');
  const [view, setView] = useState<ViewMode>('population');
  const [tip, setTip] = useState<Tip>(null);
  const [profileSlug, setProfileSlug] = useState<string | null>(null);
  const { ref, shown } = useReveal<HTMLDivElement>();
  const mapWrapRef = useRef<HTMLDivElement>(null);

  const info = useMemo(() => getMuni(active), [active]);
  const activeProfile = getMuniProfile(active);
  const activeDistrict = getDistrictMeta(active);

  const rankMap = useMemo(() => {
    const r: Record<string, number> = {};
    [...zambalesMunicipalities]
      .filter(m => !m.isCity)
      .sort((a, b) => b.population2024 - a.population2024)
      .forEach((m, i) => {
        r[m.slug] = i + 1;
      });
    return r;
  }, []);
  const rank = info && !info.isCity ? rankMap[active] : undefined;

  const sharePct =
    info && !info.isCity
      ? ((info.population2024 / ZAMBALES_POP_2024) * 100).toFixed(1)
      : null;
  const change = info ? info.population2024 - info.population2015 : 0;
  const changePct = info
    ? ((change / info.population2015) * 100).toFixed(1)
    : '0';

  const tipMuni = tip ? getMuni(tip.slug) : null;
  const tipDistrict = tip ? getDistrictMeta(tip.slug) : null;

  return (
    <div
      ref={ref}
      className={
        'transition-all duration-700 ease-out motion-reduce:transition-none ' +
        (shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4')
      }
    >
      {/* Province summary */}
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          {
            label: 'Province population (2024)',
            value: fmt.format(ZAMBALES_POP_2024),
          },
          { label: 'Municipalities', value: String(ZAMBALES_MUNI_COUNT) },
          { label: 'Capital', value: 'Iba' },
          { label: 'Largest Town', value: 'Municipality of Botolan' },
        ].map(s => (
          <div
            key={s.label}
            className="border-l-2 border-primary-200 bg-white px-3 py-2"
          >
            <div className="font-display text-xl font-bold text-gray-900">
              {s.value}
            </div>
            <div className="text-[11px] uppercase tracking-wide text-gray-500">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
        {/* Map */}
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-b from-gray-50 to-white p-3 shadow-sm">
          {/* Panel header: title + view toggle */}
          <div className="flex flex-wrap items-end justify-between gap-3 px-2 pb-3 pt-1">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-secondary-600">
                Lalawigan ng
              </p>
              <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-primary-900">
                Zambales
              </h3>
              <div
                className="mt-1.5 h-1 w-10 bg-secondary-500"
                aria-hidden="true"
              />
            </div>

            <div
              className="inline-flex shrink-0 overflow-hidden border border-gray-300 text-xs font-semibold"
              role="group"
              aria-label="Map colour view"
            >
              <button
                type="button"
                aria-pressed={view === 'population'}
                onClick={() => setView('population')}
                className={
                  'px-3 py-1.5 transition-colors ' +
                  (view === 'population'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50')
                }
              >
                Population
              </button>
              <button
                type="button"
                aria-pressed={view === 'districts'}
                onClick={() => setView('districts')}
                className={
                  'border-l border-gray-300 px-3 py-1.5 transition-colors ' +
                  (view === 'districts'
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50')
                }
              >
                Districts
              </button>
            </div>
          </div>

          <div
            ref={mapWrapRef}
            className="relative"
            onMouseLeave={() => setTip(null)}
          >
            <svg
              viewBox={`0 0 ${TARGET_W} ${VIEW_H}`}
              className="mx-auto block h-[800px] w-auto max-w-full overflow-visible"
              role="img"
              aria-label="Map of the municipalities of Zambales"
            >
              {SHAPES.map(s => {
                const on = s.slug === active;
                const isUs = s.slug === 'botolan';
                const b = bucketFor(s.pop);
                const dist = getDistrict(s.slug);
                const fill = on
                  ? '#e0a92e'
                  : view === 'districts'
                    ? dist
                      ? DISTRICT_FILL[dist]
                      : '#cbd5e1'
                    : b.fill;
                return (
                  <path
                    key={s.slug}
                    d={s.d}
                    fillRule="evenodd"
                    tabIndex={0}
                    role="button"
                    aria-pressed={on}
                    aria-label={`${s.name}, population ${fmt.format(s.pop)}`}
                    onMouseEnter={() => setActive(s.slug)}
                    onFocus={() => setActive(s.slug)}
                    onClick={() => setActive(s.slug)}
                    onMouseMove={e => {
                      const r = mapWrapRef.current?.getBoundingClientRect();
                      if (r) {
                        setTip({
                          x: e.clientX - r.left,
                          y: e.clientY - r.top,
                          slug: s.slug,
                        });
                      }
                    }}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActive(s.slug);
                      }
                    }}
                    fill={fill}
                    className={
                      'cursor-pointer outline-none transition-[fill,filter] duration-150 focus-visible:brightness-110 motion-reduce:transition-none ' +
                      (on ? 'drop-shadow-md' : '')
                    }
                    stroke={isUs ? '#e0a92e' : '#ffffff'}
                    strokeWidth={on ? 2.5 : isUs ? 2 : 1}
                  />
                );
              })}

              {/* Labels on top */}
              {SHAPES.map(s => {
                const on = s.slug === active;
                const b = bucketFor(s.pop);
                const light = view === 'districts' ? true : on || !b.dark;
                return (
                  <text
                    key={`t-${s.slug}`}
                    x={s.lx}
                    y={s.ly}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="pointer-events-none select-none font-semibold"
                    style={{
                      fontSize: 24,
                      fill: on ? '#0c1b33' : light ? '#ffffff' : '#0c1b33',
                      paintOrder: 'stroke',
                      stroke:
                        light && !on
                          ? 'rgba(8,40,110,.55)'
                          : 'rgba(255,255,255,.75)',
                      strokeWidth: 4,
                      strokeLinejoin: 'round',
                    }}
                  >
                    {s.name}
                  </text>
                );
              })}

              {/* Permanent "your town" pin on Botolan */}
              {BOTOLAN && (
                <g
                  transform={`translate(${BOTOLAN.lx},${BOTOLAN.ly - 20})`}
                  className="pointer-events-none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 0 C -7 -9 -13 -14 -13 -23 A 13 13 0 1 1 13 -23 C 13 -14 7 -9 0 0 Z"
                    fill="#e0a92e"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <circle cy="-23" r="5.5" fill="#ffffff" />
                </g>
              )}
            </svg>

            {/* Cursor tooltip */}
            {tip && tipMuni && (
              <div
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full"
                style={{ left: tip.x, top: tip.y - 12 }}
                aria-hidden="true"
              >
                <div className="whitespace-nowrap bg-ed-ink/90 px-2.5 py-1.5 text-white shadow-lg">
                  <span className="block text-sm font-bold leading-tight">
                    {tipMuni.name}
                  </span>
                  <span className="block text-[11px] text-white/80">
                    {fmt.format(tipMuni.population2024)}
                    {view === 'districts' && tipDistrict
                      ? ` · ${tipDistrict.name}`
                      : ' · pop. 2024'}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Legend */}
          {view === 'population' ? (
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 px-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                Population 2024
              </span>
              {BUCKETS.map(b => (
                <span key={b.label} className="inline-flex items-center gap-1">
                  <span
                    className="inline-block h-3 w-3"
                    style={{ background: b.fill }}
                    aria-hidden="true"
                  />
                  <span className="text-[11px] text-gray-600">{b.label}</span>
                </span>
              ))}
            </div>
          ) : (
            <div className="mt-2 px-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                  Legislative district
                </span>
                {districts.map(d => (
                  <span key={d.id} className="inline-flex items-center gap-1">
                    <span
                      className="inline-block h-3 w-3"
                      style={{ background: d.fill }}
                      aria-hidden="true"
                    />
                    <span className="text-[11px] text-gray-600">
                      {d.name} ({d.count})
                    </span>
                  </span>
                ))}
              </div>
              <p className="mt-1 text-[11px] text-gray-400">
                Olongapo City groups with the 1st district for national
                representation only.
              </p>
            </div>
          )}
          <p className="mt-1 px-1 text-[11px] text-gray-400">
            Boundaries: PSA/NAMRIA via faeldon/philippines-json-maps (MIT).
            Population: PSA 2024 Census. Olongapo is an independent city, shown
            for context. Not a legal boundary survey.
          </p>
        </div>

        {/* Info panel */}
        <div className="flex flex-col rounded-2xl border border-gray-200 border-t-4 border-t-secondary-500 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-600">
            {info?.isCity ? 'Highly Urbanized City' : 'Zambales municipality'}
          </p>
          <h3 className="mt-1 flex flex-wrap items-center gap-2 font-display text-2xl font-bold text-gray-900">
            {info?.name ?? '—'}
            {info?.capital && (
              <span className="inline-flex items-center gap-1 bg-secondary-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-secondary-800">
                <Star className="h-3 w-3" aria-hidden="true" /> Capital
              </span>
            )}
            {active === 'botolan' && (
              <span className="bg-primary-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary-800">
                Your town
              </span>
            )}
            {info?.isCity && (
              <span className="inline-flex items-center gap-1 bg-gray-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-gray-600">
                <Building2 className="h-3 w-3" aria-hidden="true" /> City
              </span>
            )}
            {rank && (
              <span className="bg-accent-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-accent-700">
                {ordinal(rank)} most populous of {ZAMBALES_MUNI_COUNT}
              </span>
            )}
          </h3>

          {info && (
            <>
              <dl className="mt-4 space-y-3">
                <div>
                  <dt className="text-xs text-gray-500">Population (2024)</dt>
                  <dd className="font-display text-3xl font-bold text-gray-900">
                    {fmt.format(info.population2024)}
                  </dd>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <div>
                    <dt className="text-xs text-gray-500">2015</dt>
                    <dd className="font-semibold text-gray-700">
                      {fmt.format(info.population2015)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-500">Growth</dt>
                    <dd className="font-semibold text-success-700">
                      +{fmt.format(change)} ({changePct}%)
                    </dd>
                  </div>
                  {info.incomeClass && (
                    <div>
                      <dt className="text-xs text-gray-500">Income class</dt>
                      <dd className="font-semibold text-gray-700">
                        {info.incomeClass}
                      </dd>
                    </div>
                  )}
                  {activeProfile && (
                    <div>
                      <dt className="text-xs text-gray-500">Barangays</dt>
                      <dd className="font-semibold text-gray-700">
                        {activeProfile.barangays}
                      </dd>
                    </div>
                  )}
                  {activeProfile && (
                    <div>
                      <dt className="text-xs text-gray-500">PSGC</dt>
                      <dd className="font-mono text-xs font-semibold text-gray-700">
                        {activeProfile.psgc}
                      </dd>
                    </div>
                  )}
                  {activeDistrict && (
                    <div>
                      <dt className="text-xs text-gray-500">District</dt>
                      <dd>
                        <span
                          className="inline-block px-2 py-0.5 text-xs font-semibold"
                          style={{
                            background: activeDistrict.chipBg,
                            color: activeDistrict.chipText,
                          }}
                        >
                          {activeDistrict.name}
                        </span>
                      </dd>
                    </div>
                  )}
                </div>
              </dl>

              {sharePct && (
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Share of province population</span>
                    <span className="font-semibold text-gray-700">
                      {sharePct}%
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full bg-gray-100">
                    <div
                      className="h-full bg-primary-600 motion-reduce:transition-none"
                      style={{
                        width: shown
                          ? `${Math.min(100, Number(sharePct))}%`
                          : '0%',
                        transition: 'width 0.5s ease-out',
                      }}
                    />
                  </div>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setProfileSlug(active)}
                  className="inline-flex items-center gap-1.5 bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
                >
                  <Info className="h-4 w-4" aria-hidden="true" />
                  View profile
                </button>
                {active === 'botolan' && (
                  <Link
                    to="/barangays"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700"
                  >
                    Explore 31 barangays
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </>
          )}

          {/* Searchable selector */}
          <label className="mt-6 block">
            <span className="mb-1 flex items-center gap-1 text-xs font-semibold text-gray-500">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Jump to a municipality
            </span>
            <select
              value={active}
              onChange={e => setActive(e.target.value)}
              className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            >
              {[...zambalesMunicipalities]
                .sort((a, b) => a.name.localeCompare(b.name))
                .map(m => (
                  <option key={m.slug} value={m.slug}>
                    {m.name}
                  </option>
                ))}
            </select>
          </label>
          <MuniComparison active={active} onSelect={setActive} />
        </div>
      </div>

      {/* Text alternative */}
      <details className="mt-4">
        <summary className="cursor-pointer text-sm font-semibold text-primary-700">
          Text alternative: all municipalities by population
        </summary>
        <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {[...zambalesMunicipalities]
            .sort((a, b) => b.population2024 - a.population2024)
            .map(m => (
              <li key={m.slug} className="flex justify-between gap-2">
                <span className="text-gray-800">
                  {m.name}
                  {m.capital ? ' (capital)' : ''}
                  {m.isCity ? ' (city)' : ''}
                </span>
                <span className="text-gray-500">
                  {fmt.format(m.population2024)}
                </span>
              </li>
            ))}
        </ul>
      </details>

      {profileSlug && (
        <MuniProfileModal
          slug={profileSlug}
          onClose={() => setProfileSlug(null)}
        />
      )}
    </div>
  );
}
