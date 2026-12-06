import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
  ScrollText,
  Search,
} from 'lucide-react';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import SEO from '../components/SEO';
import { siteConfig } from '../config/site';
import {
  allLegislation,
  documentForNumber,
  ordinances,
  recentResolutions,
  RESOLUTIONS_SOURCE,
  RESOLUTIONS_TOTAL,
} from '../data/resolutions';

type Filter = 'all' | 'ordinance' | 'resolution';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'ordinance', label: 'Ordinances' },
  { key: 'resolution', label: 'Resolutions' },
];

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function Ordinances() {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allLegislation.filter(r => {
      const kind = r.kind ?? 'resolution';
      if (filter !== 'all' && kind !== filter) return false;
      if (!q) return true;
      return (
        r.number.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <>
      <SEO
        title="Ordinances & Resolutions"
        description={`Local laws and resolutions passed by the Sangguniang Bayan of ${siteConfig.shortName}, compiled from the official register.`}
      />
      <Section className="p-3 mb-12">
        <Breadcrumbs
          className="mb-8"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Transparency', href: '/transparency' },
            { label: 'Ordinances & Resolutions' },
          ]}
        />

        <SectionHeading
          level={1}
          kicker="Local legislation"
          title="Ordinances & Resolutions"
          description={`Local laws and resolutions passed by the Sangguniang Bayan of ${siteConfig.shortName}. The official register lists ${RESOLUTIONS_TOTAL} records across Series 2001–2026; a verified selection is shown here.`}
        />

        <div className="mb-6 border border-primary-200 bg-primary-50 p-4 text-sm text-gray-700">
          <strong className="font-semibold text-gray-900">
            Ordinances vs. resolutions:
          </strong>{' '}
          an <em>ordinance</em> is a local law of lasting effect; a{' '}
          <em>resolution</em> expresses the council&rsquo;s decision or
          authorization on a specific matter. Summaries are condensed — open the
          official register for the full text.
        </div>

        {/* Controls */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by type"
          >
            {FILTERS.map(f => {
              const active = filter === f.key;
              const count =
                f.key === 'all'
                  ? allLegislation.length
                  : f.key === 'ordinance'
                    ? ordinances.length
                    : recentResolutions.length;
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.key)}
                  className={
                    'inline-flex items-center gap-1.5 border px-3 py-1.5 text-sm font-semibold transition-colors ' +
                    (active
                      ? 'border-primary-600 bg-primary-600 text-white'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400')
                  }
                >
                  {f.label}
                  <span
                    className={
                      'font-mono text-xs ' +
                      (active ? 'text-primary-100' : 'text-gray-400')
                    }
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="relative sm:w-72">
            <span className="sr-only">Search ordinances and resolutions</span>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search number or subject…"
              className="w-full border border-gray-300 py-2 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            />
          </label>
        </div>

        {/* List */}
        {list.length === 0 ? (
          <div className="border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
            <p className="text-sm text-gray-600">
              No records match your search. Try a different term, or{' '}
              <a
                href={RESOLUTIONS_SOURCE}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-primary-600 hover:text-primary-700"
              >
                browse the official register
              </a>
              .
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {list.map(r => {
              const kind = r.kind ?? 'resolution';
              const isOrd = kind === 'ordinance';
              const Icon = isOrd ? ScrollText : FileText;
              const doc = documentForNumber(r.number, kind);
              return (
                <li
                  key={`${kind}-${r.number}`}
                  className="border border-gray-200 bg-white p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={
                          'inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ' +
                          (isOrd
                            ? 'bg-primary-100 text-primary-800'
                            : 'bg-gray-100 text-gray-700')
                        }
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        {isOrd ? 'Ordinance' : 'Resolution'}
                      </span>
                      <h2 className="font-semibold text-gray-900">
                        {r.number}
                      </h2>
                    </div>
                    <span className="text-sm text-gray-500">
                      {fmtDate(r.date)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-700">{r.summary}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    {r.vote && (
                      <span className="text-xs font-medium text-primary-700">
                        {r.vote}
                      </span>
                    )}
                    {doc ? (
                      <a
                        href={doc}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Download PDF
                      </a>
                    ) : (
                      <a
                        href={RESOLUTIONS_SOURCE}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-gray-700"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Full text at official register
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Source + back */}
        <div className="mt-8 border border-gray-200 bg-gray-50 p-6">
          <h2 className="text-base font-semibold text-gray-900">
            Where this comes from
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Records are compiled from the official Sangguniang Bayan register.
            This community-run portal shows a verified selection; the register
            holds the complete, authoritative text of every ordinance and
            resolution.
          </p>
          <a
            href={RESOLUTIONS_SOURCE}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            View the full official register
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <Link
          to="/transparency"
          className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Transparency
        </Link>
      </Section>
    </>
  );
}
