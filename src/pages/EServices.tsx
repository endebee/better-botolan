import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ExternalLink, Search } from 'lucide-react';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import SEO from '../components/SEO';
import { eServiceGroups } from '../data/eservices';

export default function EServices() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<string>('all');

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return eServiceGroups
      .filter(g => group === 'all' || g.id === group)
      .map(g => ({
        ...g,
        services: g.services.filter(
          s =>
            !q ||
            s.name.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q) ||
            s.agency.toLowerCase().includes(q)
        ),
      }))
      .filter(g => g.services.length > 0);
  }, [query, group]);

  return (
    <>
      <SEO
        title="e-Services — Transact Online"
        description="Official online government services for residents of Botolan — PhilSys, PSA, BIR, SSS, PhilHealth, Pag-IBIG, LTO, passport, NBI clearance, and more."
      />
      <Section className="p-3 mb-12">
        <Breadcrumbs
          className="mb-8"
          items={[{ label: 'Home', href: '/' }, { label: 'e-Services' }]}
        />

        <SectionHeading
          level={1}
          kicker="Transact online"
          title="e-Services"
          description="Start common government transactions online. These links go to the official national agency websites — this portal only points you to them."
        />

        {/* Controls */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by category"
          >
            <button
              type="button"
              aria-pressed={group === 'all'}
              onClick={() => setGroup('all')}
              className={
                'border px-3 py-1.5 text-sm font-semibold transition-colors ' +
                (group === 'all'
                  ? 'border-primary-600 bg-primary-600 text-white'
                  : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400')
              }
            >
              All
            </button>
            {eServiceGroups.map(g => (
              <button
                key={g.id}
                type="button"
                aria-pressed={group === g.id}
                onClick={() => setGroup(g.id)}
                className={
                  'border px-3 py-1.5 text-sm font-semibold transition-colors ' +
                  (group === g.id
                    ? 'border-primary-600 bg-primary-600 text-white'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400')
                }
              >
                {g.title}
              </button>
            ))}
          </div>

          <label className="relative sm:w-64">
            <span className="sr-only">Search services</span>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search a service or agency…"
              className="w-full border border-gray-300 py-2 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
            />
          </label>
        </div>

        {groups.length === 0 ? (
          <div className="border border-dashed border-gray-300 bg-gray-50 p-10 text-center text-sm text-gray-600">
            No services match your search.
          </div>
        ) : (
          <div className="space-y-10">
            {groups.map(g => (
              <section key={g.id} aria-labelledby={`es-${g.id}`}>
                <h2
                  id={`es-${g.id}`}
                  className="mb-3 font-display text-lg font-bold text-gray-900"
                >
                  {g.title}
                </h2>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {g.services.map(s => {
                    const external = s.url.startsWith('http');
                    const inner = (
                      <>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold text-gray-900">
                            {s.name}
                          </h3>
                          <span className="shrink-0 bg-gray-100 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-gray-500">
                            {s.agency}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-gray-600">
                          {s.description}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary-600 group-hover:text-primary-700">
                          {external ? 'Go to official site' : 'Open'}
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </span>
                      </>
                    );
                    return (
                      <li key={s.name}>
                        {external ? (
                          <a
                            href={s.url}
                            target="_blank"
                            rel="noreferrer"
                            className="group block h-full border border-gray-200 bg-white p-4 transition-colors hover:border-primary-300"
                          >
                            {inner}
                          </a>
                        ) : (
                          <Link
                            to={s.url}
                            className="group block h-full border border-gray-200 bg-white p-4 transition-colors hover:border-primary-300"
                          >
                            {inner}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}

        <p className="mt-8 border-t border-gray-100 pt-4 text-xs text-gray-500">
          These are official national-government services, linked for your
          convenience. Better Botolan doesn’t operate them and isn’t responsible
          for their content — always check that you’re on the official site
          before entering personal or payment details.
        </p>
      </Section>
    </>
  );
}
