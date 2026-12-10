import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  AlertTriangle,
  ArrowRight,
  Info,
  Siren,
  X,
  type LucideIcon,
} from 'lucide-react';
import { activeAdvisories, type AdvisorySeverity } from '../../data/advisories';

const DISMISS_KEY = 'bb-advisories-dismissed';

const STYLE: Record<
  AdvisorySeverity,
  { bar: string; icon: LucideIcon; iconClass: string }
> = {
  info: {
    bar: 'bg-primary-50 border-primary-200 text-primary-900',
    icon: Info,
    iconClass: 'text-primary-600',
  },
  warning: {
    bar: 'bg-warning-50 border-warning-300 text-gray-900',
    icon: AlertTriangle,
    iconClass: 'text-warning-600',
  },
  danger: {
    bar: 'bg-error-50 border-error-300 text-error-900',
    icon: Siren,
    iconClass: 'text-error-600',
  },
};

function readDismissed(): string[] {
  try {
    const raw = localStorage.getItem(DISMISS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

/**
 * Site-wide banner for public advisories. Shows every active advisory the
 * visitor hasn't dismissed; dismissals persist per-advisory on the device.
 * Renders nothing when there's nothing active — invisible until needed.
 */
export default function AlertBanner() {
  const active = useMemo(() => activeAdvisories(), []);
  const [dismissed, setDismissed] = useState<string[]>(() => readDismissed());

  const dismiss = (id: string) => {
    setDismissed(prev => {
      const next = prev.includes(id) ? prev : [...prev, id];
      try {
        localStorage.setItem(DISMISS_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const shown = active.filter(a => !dismissed.includes(a.id));
  if (shown.length === 0) return null;

  return (
    <div aria-label="Public advisories" role="region">
      {shown.map(a => {
        const s = STYLE[a.severity];
        const Icon = s.icon;
        return (
          <div key={a.id} className={`border-b ${s.bar}`}>
            <div className="container mx-auto flex items-start gap-3 px-4 py-2.5">
              <Icon
                className={`mt-0.5 h-5 w-5 shrink-0 ${s.iconClass}`}
                aria-hidden="true"
              />
              <p className="min-w-0 flex-1 text-sm">
                <span className="font-semibold">{a.title}:</span> {a.message}
                {a.link && (
                  <Link
                    to={a.link.href}
                    className="ml-1 inline-flex items-center gap-0.5 font-semibold underline underline-offset-2"
                  >
                    {a.link.label}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </p>
              <button
                type="button"
                onClick={() => dismiss(a.id)}
                aria-label="Dismiss advisory"
                className="-mr-1 shrink-0 p-1 opacity-70 hover:opacity-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
