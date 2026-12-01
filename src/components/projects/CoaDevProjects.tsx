import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router';
import { coaAudit } from '../../data/coaAudit';

const years = coaAudit.filter(y => y.devProjects);

/**
 * COA-verified 20% Development Fund project completion, 2022–2025.
 * The authoritative "local projects" record — independent of LGU self-reporting.
 */
export default function CoaDevProjects() {
  if (years.length === 0) return null;

  return (
    <section>
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-primary-700" aria-hidden="true" />
        <h2 className="font-display text-xl font-bold text-gray-900">
          Development projects — audited record
        </h2>
      </div>
      <p className="mt-2 max-w-3xl text-sm text-gray-600">
        Each year the municipality plans development projects funded by the 20%
        Development Fund. These are the completion rates the{' '}
        <strong>Commission on Audit (COA)</strong> actually verified — not a
        self-reported figure.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {years.map(y => {
          const d = y.devProjects!;
          return (
            <article
              key={y.year}
              className="border border-gray-200 bg-white p-5"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-lg font-bold text-gray-900">
                  CY {y.year}
                </h3>
                <span className="text-lg font-bold text-primary-700">
                  {d.rate}%
                </span>
              </div>
              <div
                className="mt-2 h-2 w-full bg-gray-100"
                role="img"
                aria-label={`${d.completed} of ${d.planned} planned projects completed`}
              >
                <div
                  className="h-2 bg-primary-600"
                  style={{ width: `${Math.min(100, d.rate)}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-gray-600">
                {d.completed} of {d.planned} planned projects completed
              </p>
              {y.projectNote && (
                <p className="mt-2 text-sm text-gray-700">{y.projectNote}</p>
              )}
              {y.exampleProjects && y.exampleProjects.length > 0 && (
                <div className="mt-3">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                    Example projects
                  </p>
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {y.exampleProjects.map((p, i) => (
                      <li
                        key={i}
                        className="border border-gray-200 bg-gray-50 px-2 py-0.5 text-xs text-gray-700"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <Link
        to="/audited-finances"
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
      >
        See full audited finances &amp; download COA reports
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
