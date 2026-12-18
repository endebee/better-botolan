import { useMemo, useState } from 'react';
import {
  Flame,
  GraduationCap,
  HeartPulse,
  Info,
  MapPin,
  Search,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import {
  BOTOLAN_RING,
  botolanFacilities,
  type FacilityType,
} from '../../data/criticalFacilities';
import { useReveal } from '../../hooks/useReveal';

const TYPES: Record<
  FacilityType,
  {
    label: string;
    short: string;
    icon: LucideIcon;
    color: string;
    bg: string;
    text: string;
  }
> = {
  health: {
    label: 'Health facilities',
    short: 'Health',
    icon: HeartPulse,
    color: '#0f766e',
    bg: '#e6f5f2',
    text: '#0f5d4f',
  },
  school: {
    label: 'Schools',
    short: 'Schools',
    icon: GraduationCap,
    color: '#1f54c4',
    bg: '#e8eefc',
    text: '#0c447c',
  },
  police: {
    label: 'Police',
    short: 'Police',
    icon: ShieldCheck,
    color: '#b45309',
    bg: '#fbf0dd',
    text: '#7a4a07',
  },
};
const TYPE_ORDER: FacilityType[] = ['health', 'school', 'police'];

/* ---- equirectangular projection from Botolan's boundary ---- */
const MID_LAT =
  BOTOLAN_RING.reduce((s, p) => s + p[1], 0) / BOTOLAN_RING.length;
const COS = Math.cos((MID_LAT * Math.PI) / 180);
const LONS = BOTOLAN_RING.map(p => p[0]);
const LATS = BOTOLAN_RING.map(p => p[1]);
const PAD = 0.012;
const MINLON = Math.min(...LONS) - PAD;
const MAXLON = Math.max(...LONS) + PAD;
const MINLAT = Math.min(...LATS) - PAD;
const MAXLAT = Math.max(...LATS) + PAD;
const W = 1000;
const SCALE = W / ((MAXLON - MINLON) * COS);
const H = Math.round((MAXLAT - MINLAT) * SCALE);
function proj(lon: number, lat: number): [number, number] {
  return [
    Math.round((lon - MINLON) * COS * SCALE * 10) / 10,
    Math.round((MAXLAT - lat) * SCALE * 10) / 10,
  ];
}
const OUTLINE =
  BOTOLAN_RING.map(
    ([lo, la], i) => `${i ? 'L' : 'M'}${proj(lo, la).join(',')}`
  ).join('') + 'Z';
const POINTS = botolanFacilities.map((f, i) => {
  const [x, y] = proj(f.lon, f.lat);
  return { ...f, i, x, y };
});

export default function CriticalFacilities() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const [filter, setFilter] = useState<FacilityType | 'all'>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const c: Record<FacilityType, number> = { health: 0, school: 0, police: 0 };
    botolanFacilities.forEach(f => (c[f.type] += 1));
    return c;
  }, []);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POINTS.filter(
      p =>
        (filter === 'all' || p.type === filter) &&
        (!q || p.name.toLowerCase().includes(q))
    );
  }, [filter, query]);

  const visible = useMemo(() => new Set(list.map(p => p.i)), [list]);
  const activePt =
    active != null && visible.has(active) ? POINTS[active] : null;

  const toggle = (t: FacilityType) => {
    setFilter(prev => (prev === t ? 'all' : t));
    setActive(null);
  };

  return (
    <section
      ref={ref}
      aria-labelledby="critical-facilities"
      className={
        'transition-all duration-700 ease-out motion-reduce:transition-none ' +
        (shown ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0')
      }
    >
      {/* Header */}
      <p className="text-xs font-semibold uppercase tracking-wider text-primary-600">
        Know your area
      </p>
      <h2
        id="critical-facilities"
        className="mt-1 font-display text-2xl font-bold text-gray-900 sm:text-3xl"
      >
        Critical facilities in Botolan
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-gray-600">
        Where the nearest health station, school (a common evacuation point) and
        police post are. Tap a tile to filter, search by name, or tap a point on
        the map.
      </p>

      {/* Coverage disclaimer */}
      <div className="mt-5 flex items-start gap-2 border border-warning-200 bg-warning-50 p-3 text-sm text-gray-700">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-warning-600"
          aria-hidden="true"
        />
        <span>
          Mapped from open data (OpenStreetMap via UP WebGIS), so coverage is{' '}
          <strong>partial</strong>. Botolan&apos;s{' '}
          <span className="inline-flex items-center gap-1 font-semibold">
            <Flame className="h-3.5 w-3.5 text-error-600" aria-hidden="true" />{' '}
            BFP fire station
          </span>{' '}
          and the PNP municipal police station aren&apos;t in this dataset yet —
          in a real emergency, always call the hotlines above.
        </span>
      </div>

      {/* Stat tiles / filters */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {TYPE_ORDER.map(t => {
          const m = TYPES[t];
          const Icon = m.icon;
          const on = filter === t;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(t)}
              className={
                'flex flex-col items-start border-l-4 p-3 text-left transition-colors ' +
                (on ? 'bg-gray-50' : 'bg-white hover:bg-gray-50')
              }
              style={{ borderLeftColor: m.color }}
            >
              <span
                className="flex items-center gap-1.5"
                style={{ color: m.text }}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-wide">
                  {m.short}
                </span>
              </span>
              <span className="mt-1 font-display text-2xl font-bold text-gray-900">
                {counts[t]}
              </span>
              <span className="text-[11px] text-gray-400">
                {on ? 'Showing' : 'Tap to filter'}
              </span>
            </button>
          );
        })}
        {/* Fire — not mapped */}
        <div className="flex flex-col items-start border-l-4 border-gray-200 bg-white p-3">
          <span className="flex items-center gap-1.5 text-gray-400">
            <Flame className="h-4 w-4" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-wide">
              Fire
            </span>
          </span>
          <span className="mt-1 font-display text-2xl font-bold text-gray-300">
            0
          </span>
          <span className="text-[11px] text-gray-400">Not in open data</span>
        </div>
      </div>

      {filter !== 'all' && (
        <button
          type="button"
          onClick={() => {
            setFilter('all');
            setActive(null);
          }}
          className="mt-3 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          ← Show all {botolanFacilities.length} facilities
        </button>
      )}

      <div className="mt-5 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Map */}
        <div className="self-start rounded-2xl border border-gray-200 bg-gradient-to-b from-gray-50 to-white p-3 shadow-sm">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mx-auto block h-[360px] w-auto max-w-full overflow-visible"
            role="img"
            aria-label="Map of critical facilities in Botolan"
          >
            <path
              d={OUTLINE}
              fill="#eef2f7"
              stroke="#08286e"
              strokeWidth={3}
              strokeLinejoin="round"
            />
            {POINTS.map(p => {
              const m = TYPES[p.type];
              const vis = visible.has(p.i);
              const on = activePt?.i === p.i;
              return (
                <circle
                  key={p.i}
                  cx={p.x}
                  cy={p.y}
                  r={on ? 13 : 8}
                  fill={m.color}
                  stroke="#ffffff"
                  strokeWidth={on ? 4 : 2}
                  opacity={vis ? 1 : 0.12}
                  tabIndex={vis ? 0 : -1}
                  role="button"
                  aria-label={`${p.name}, ${m.label}`}
                  onMouseEnter={() => vis && setActive(p.i)}
                  onFocus={() => vis && setActive(p.i)}
                  onClick={() => vis && setActive(p.i)}
                  style={{
                    cursor: vis ? 'pointer' : 'default',
                    outline: 'none',
                  }}
                  className="transition-[r] duration-150 motion-reduce:transition-none"
                />
              );
            })}
            {/* Active label */}
            {activePt &&
              (() => {
                const label = activePt.name;
                const w = Math.min(Math.max(label.length * 11 + 28, 120), 460);
                const lx = Math.min(
                  Math.max(activePt.x, w / 2 + 6),
                  W - w / 2 - 6
                );
                const below = activePt.y < 70;
                const ly = below ? activePt.y + 22 : activePt.y - 44;
                return (
                  <g pointerEvents="none">
                    <rect
                      x={lx - w / 2}
                      y={ly}
                      width={w}
                      height={34}
                      rx={4}
                      fill="#0c1b33"
                    />
                    <text
                      x={lx}
                      y={ly + 22}
                      textAnchor="middle"
                      fill="#ffffff"
                      style={{ fontSize: 19, fontWeight: 600 }}
                    >
                      {label}
                    </text>
                  </g>
                );
              })()}
          </svg>
          {/* Legend */}
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 px-1">
            {TYPE_ORDER.map(t => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-3 w-3 rounded-full"
                  style={{ background: TYPES[t].color }}
                  aria-hidden="true"
                />
                <span className="text-[11px] text-gray-600">
                  {TYPES[t].label} ({counts[t]})
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <label className="relative mb-3 block">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <span className="sr-only">Search facilities</span>
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by name…"
              className="w-full border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            />
          </label>

          <p className="mb-2 text-xs text-gray-500">
            {list.length} {list.length === 1 ? 'facility' : 'facilities'}
            {filter !== 'all' ? ` · ${TYPES[filter].label}` : ''}
          </p>

          <ul className="max-h-[420px] space-y-1.5 overflow-y-auto pr-1">
            {list.map(p => {
              const m = TYPES[p.type];
              const Icon = m.icon;
              const on = activePt?.i === p.i;
              return (
                <li key={p.i}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(p.i)}
                    onFocus={() => setActive(p.i)}
                    onClick={() => setActive(p.i)}
                    className={
                      'flex w-full items-center gap-3 border p-2.5 text-left transition-colors ' +
                      (on
                        ? 'border-primary-300 bg-primary-50'
                        : 'border-gray-100 bg-white hover:bg-gray-50')
                    }
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                      style={{ background: m.bg, color: m.color }}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-gray-900">
                        {p.name}
                      </span>
                      <span
                        className="text-[11px] font-semibold uppercase tracking-wide"
                        style={{ color: m.text }}
                      >
                        {m.short}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
            {list.length === 0 && (
              <li className="px-1 py-6 text-center text-sm text-gray-500">
                No facility matches &ldquo;{query}&rdquo;.
              </li>
            )}
          </ul>
        </div>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-gray-400">
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
        Source: UP WebGIS critical facilities, consolidated by BetterGov.PH Open
        Data (OpenStreetMap-derived, Nov 2026). Partial coverage — not a
        complete registry.
      </p>
    </section>
  );
}
