import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ArrowRight, MapPin } from 'lucide-react';
import {
  botolanBarangayShapes,
  botolanGeoBounds,
} from '../../data/botolanBarangaysGeo';
import { getBarangay } from '../../data/barangays';

const fmt = new Intl.NumberFormat('en-PH');

const { minLon, minLat, maxLon, maxLat } = botolanGeoBounds;
const MID_LAT = (minLat + maxLat) / 2;
const COS = Math.cos((MID_LAT * Math.PI) / 180);
const PROJ_W = (maxLon - minLon) * COS;
const PROJ_H = maxLat - minLat;
const TARGET_W = 1000;
const SCALE = TARGET_W / PROJ_W;
const VIEW_H = Math.round(PROJ_H * SCALE);

function toXY(lon: number, lat: number): [number, number] {
  const x = (lon - minLon) * COS * SCALE;
  const y = (maxLat - lat) * SCALE;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

/** Pre-compute an SVG path + label anchor for each barangay. */
const SHAPES = botolanBarangayShapes.map(s => {
  let d = '';
  let cx = 0;
  let cy = 0;
  let n = 0;
  for (const ring of s.rings) {
    ring.forEach(([lon, lat], i) => {
      const [x, y] = toXY(lon, lat);
      d += `${i === 0 ? 'M' : 'L'}${x},${y}`;
      cx += x;
      cy += y;
      n += 1;
    });
    d += 'Z';
  }
  return { slug: s.slug, name: s.name, d, cx: cx / n, cy: cy / n };
});

export default function BotolanBarangayMap() {
  const [active, setActive] = useState<string | null>(null);
  const navigate = useNavigate();

  const info = useMemo(
    () => (active ? getBarangay(active) : undefined),
    [active]
  );
  const activeName =
    SHAPES.find(s => s.slug === active)?.name ?? info?.name ?? '';

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Map */}
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-3">
          <svg
            viewBox={`0 0 ${TARGET_W} ${VIEW_H}`}
            className="h-auto w-full"
            role="img"
            aria-label="Map of the 31 barangays of Botolan"
          >
            {SHAPES.map(s => {
              const on = s.slug === active;
              return (
                <path
                  key={s.slug}
                  d={s.d}
                  tabIndex={0}
                  role="button"
                  aria-label={`${s.name}${
                    getBarangay(s.slug)
                      ? `, population ${fmt.format(
                          getBarangay(s.slug)!.population2020
                        )}`
                      : ''
                  }`}
                  onMouseEnter={() => setActive(s.slug)}
                  onFocus={() => setActive(s.slug)}
                  onClick={() => navigate(`/barangays/${s.slug}`)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/barangays/${s.slug}`);
                    }
                  }}
                  className={
                    'cursor-pointer outline-none transition-colors duration-150 motion-reduce:transition-none ' +
                    (on
                      ? 'fill-secondary-400 stroke-secondary-600'
                      : 'fill-primary-800 stroke-white hover:fill-primary-700 focus-visible:fill-primary-700')
                  }
                  strokeWidth={on ? 2 : 1}
                />
              );
            })}
            {/* Poblacion marker */}
            {SHAPES.filter(s => getBarangay(s.slug)?.poblacion).map(s => (
              <circle
                key={`pob-${s.slug}`}
                cx={s.cx}
                cy={s.cy}
                r={6}
                className="pointer-events-none fill-white stroke-primary-900"
                strokeWidth={1.5}
              />
            ))}
          </svg>
          <p className="mt-2 px-1 text-xs text-gray-500">
            Barangay boundaries: PSA/NAMRIA via faeldon/philippines-json-maps
            (MIT). Simplified for display — not a legal boundary survey.
          </p>
        </div>

        {/* Info panel */}
        <div className="flex flex-col rounded-2xl border-t-4 border-t-secondary-500 border border-gray-200 bg-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-600">
            Explore Botolan
          </p>
          {info ? (
            <>
              <h3 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-gray-900">
                {activeName}
                {info.poblacion && (
                  <span className="bg-primary-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary-800">
                    Town center
                  </span>
                )}
              </h3>
              <dl className="mt-4 space-y-3">
                <div>
                  <dt className="text-xs text-gray-500">Population (2020)</dt>
                  <dd className="font-display text-3xl font-bold text-gray-900">
                    {fmt.format(info.population2020)}
                  </dd>
                </div>
                <div className="flex gap-6 text-sm">
                  <div>
                    <dt className="text-xs text-gray-500">2015</dt>
                    <dd className="font-semibold text-gray-700">
                      {fmt.format(info.population2015)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-gray-500">Change</dt>
                    <dd className="font-semibold text-gray-700">
                      {info.population2020 >= info.population2015 ? '+' : ''}
                      {fmt.format(info.population2020 - info.population2015)}
                    </dd>
                  </div>
                </div>
              </dl>
              {info.tags && info.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {info.tags.map(t => (
                    <span
                      key={t}
                      className="bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              <Link
                to={`/barangays/${info.slug}`}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700"
              >
                View {activeName} profile
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </>
          ) : (
            <>
              <h3 className="mt-1 font-display text-2xl font-bold text-gray-900">
                Your community, in view
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Hover, tap, or search a barangay on the map to see its
                population and profile. Botolan has 31 barangays.
              </p>
            </>
          )}

          {/* Searchable selector (and touch/keyboard fallback) */}
          <label className="mt-6 block">
            <span className="mb-1 flex items-center gap-1 text-xs font-semibold text-gray-500">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Jump to a barangay
            </span>
            <select
              value={active ?? ''}
              onChange={e => setActive(e.target.value || null)}
              className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            >
              <option value="">Select a barangay…</option>
              {[...SHAPES]
                .sort((a, b) => a.name.localeCompare(b.name))
                .map(s => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
            </select>
          </label>
        </div>
      </div>

      {/* Text alternative for accessibility / no-SVG */}
      <details className="mt-4">
        <summary className="cursor-pointer text-sm font-semibold text-primary-700">
          Text alternative: all 31 barangays
        </summary>
        <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {[...SHAPES]
            .sort((a, b) => a.name.localeCompare(b.name))
            .map(s => {
              const b = getBarangay(s.slug);
              return (
                <li key={s.slug} className="flex justify-between gap-2">
                  <Link
                    to={`/barangays/${s.slug}`}
                    className="text-primary-700 hover:underline"
                  >
                    {s.name}
                  </Link>
                  {b && (
                    <span className="text-gray-500">
                      {fmt.format(b.population2020)}
                    </span>
                  )}
                </li>
              );
            })}
        </ul>
      </details>
    </>
  );
}
