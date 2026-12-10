import { useMemo, useState } from 'react';
import { Check, PackageCheck, RotateCcw } from 'lucide-react';
import { emergencyKit, KIT_ITEM_COUNT } from '../../data/emergencyKit';

const STORE_KEY = 'bb-emergency-kit:v1';

function readChecked(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

/**
 * Interactive go-bag checklist. Progress is saved on the visitor's device so
 * they can pack over several days and come back to it.
 */
export default function EmergencyKit() {
  const [checked, setChecked] = useState<Record<string, boolean>>(() =>
    readChecked()
  );

  const persist = (next: Record<string, boolean>) => {
    setChecked(next);
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(next));
    } catch {
      /* best-effort */
    }
  };

  const toggle = (id: string) => persist({ ...checked, [id]: !checked[id] });
  const reset = () => persist({});

  const done = useMemo(
    () => Object.values(checked).filter(Boolean).length,
    [checked]
  );
  const pct = Math.round((done / KIT_ITEM_COUNT) * 100);
  const ready = done === KIT_ITEM_COUNT;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <PackageCheck
            className="h-6 w-6 text-primary-600"
            aria-hidden="true"
          />
          <h3 className="font-display text-xl font-bold text-gray-900">
            Build your go-bag
          </h3>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-800"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      <p className="mt-1 text-sm text-gray-600">
        Tick off what you already have. Your progress is saved on this device.
      </p>

      {/* Progress */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-gray-900">
            {ready
              ? 'Your go-bag is ready! 🎒'
              : `${done} of ${KIT_ITEM_COUNT} ready`}
          </span>
          <span className="font-mono text-xs text-gray-500">{pct}%</span>
        </div>
        <div
          className="mt-1.5 h-2.5 w-full overflow-hidden bg-gray-100"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Go-bag readiness"
        >
          <div
            className={`h-full ${ready ? 'bg-success-600' : 'bg-primary-600'} motion-reduce:transition-none`}
            style={{ width: `${pct}%`, transition: 'width 0.4s ease-out' }}
          />
        </div>
      </div>

      {/* Categories */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {emergencyKit.map(cat => (
          <div key={cat.id}>
            <h4 className="mb-2 text-sm font-bold uppercase tracking-wide text-gray-500">
              {cat.title}
            </h4>
            <ul className="space-y-1.5">
              {cat.items.map(item => {
                const on = !!checked[item.id];
                return (
                  <li key={item.id}>
                    <label className="flex cursor-pointer items-start gap-2.5">
                      <span
                        className={
                          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ' +
                          (on
                            ? 'border-primary-600 bg-primary-600 text-white'
                            : 'border-gray-300 bg-white')
                        }
                      >
                        {on && (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </span>
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => toggle(item.id)}
                        className="sr-only"
                      />
                      <span className="text-sm">
                        <span
                          className={
                            on ? 'text-gray-400 line-through' : 'text-gray-800'
                          }
                        >
                          {item.label}
                        </span>
                        {item.note && (
                          <span className="block text-xs text-gray-400">
                            {item.note}
                          </span>
                        )}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
