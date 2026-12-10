import { zambalesMunicipalities } from '../../data/zambalesMunicipalities';

const fmt = new Intl.NumberFormat('en-PH');

/**
 * Ranked population comparison of the 13 Zambales municipalities, for the
 * map's info panel. Reads whatever values are in zambalesMunicipalities, so it
 * stays correct if the census year is updated. Clicking a row selects that
 * municipality (and updates the map via onSelect).
 */
export default function MuniComparison({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (slug: string) => void;
}) {
  const ranked = [...zambalesMunicipalities]
    .filter(m => !m.isCity)
    .sort((a, b) => b.population2024 - a.population2024);
  const max = ranked[0]?.population2024 ?? 1;

  return (
    <div className="mt-6 border-t border-gray-100 pt-4">
      <h4 className="mb-3 text-sm font-bold text-gray-900">
        How the 13 towns compare
      </h4>
      <ul className="space-y-0.5">
        {ranked.map((m, i) => {
          const on = m.slug === active;
          return (
            <li key={m.slug}>
              <button
                type="button"
                onClick={() => onSelect(m.slug)}
                aria-pressed={on}
                className={
                  'flex w-full items-center gap-2 px-1 py-1 text-left text-xs transition-colors ' +
                  (on ? 'bg-secondary-50' : 'hover:bg-gray-50')
                }
              >
                <span className="w-4 shrink-0 font-mono text-gray-400">
                  {i + 1}
                </span>
                <span
                  className={
                    'w-24 shrink-0 truncate ' +
                    (on ? 'font-bold text-gray-900' : 'text-gray-700')
                  }
                >
                  {m.name}
                </span>
                <span className="relative h-2.5 flex-1 bg-gray-100">
                  <span
                    className={
                      'absolute inset-y-0 left-0 ' +
                      (on ? 'bg-secondary-500' : 'bg-primary-500')
                    }
                    style={{ width: `${(m.population2024 / max) * 100}%` }}
                  />
                </span>
                <span className="w-12 shrink-0 text-right tabular-nums text-gray-500">
                  {fmt.format(m.population2024)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
