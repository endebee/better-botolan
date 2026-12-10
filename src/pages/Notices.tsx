import { useMemo, useState } from 'react';
import {
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Info,
  Megaphone,
  type LucideIcon,
} from 'lucide-react';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import SEO from '../components/SEO';
import {
  NOTICE_TYPES,
  noticeDocUrl,
  noticesByDate,
  type NoticeType,
} from '../data/notices';

const META: Record<
  NoticeType,
  { label: string; icon: LucideIcon; tone: string }
> = {
  vacancy: {
    label: 'Job',
    icon: Briefcase,
    tone: 'bg-primary-100 text-primary-800',
  },
  scholarship: {
    label: 'Scholarship',
    icon: GraduationCap,
    tone: 'bg-secondary-100 text-secondary-800',
  },
  bid: { label: 'Bid', icon: FileText, tone: 'bg-accent-100 text-accent-800' },
  notice: { label: 'Notice', icon: Info, tone: 'bg-gray-100 text-gray-700' },
};

function fmt(iso: string): string {
  return new Date(iso).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function Notices() {
  const [filter, setFilter] = useState<NoticeType | 'all'>('all');

  const list = useMemo(
    () => noticesByDate.filter(n => filter === 'all' || n.type === filter),
    [filter]
  );
  const hasSamples = list.some(n => n.sample);

  return (
    <>
      <SEO
        title="Public Notices"
        description="Job vacancies, scholarships, bid and procurement notices, and public announcements for the Municipality of Botolan."
      />
      <Section className="p-3 mb-12">
        <Breadcrumbs
          className="mb-8"
          items={[{ label: 'Home', href: '/' }, { label: 'Public Notices' }]}
        />

        <SectionHeading
          level={1}
          kicker="Bulletin board"
          title="Public notices"
          description="Job vacancies, scholarships, bids and procurement, and public announcements from the municipality."
        />

        {/* Filters */}
        <div
          className="mb-6 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by type"
        >
          {[{ key: 'all', label: 'All' }, ...NOTICE_TYPES].map(t => {
            const active = filter === t.key;
            return (
              <button
                key={t.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(t.key as NoticeType | 'all')}
                className={
                  'border px-3 py-1.5 text-sm font-semibold transition-colors ' +
                  (active
                    ? 'border-primary-600 bg-primary-600 text-white'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400')
                }
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {hasSamples && (
          <div className="mb-6 flex items-start gap-2 border border-secondary-200 bg-secondary-50 p-3 text-sm text-gray-700">
            <Megaphone
              className="mt-0.5 h-4 w-4 shrink-0 text-secondary-700"
              aria-hidden="true"
            />
            <span>
              The entries marked <strong>Example</strong> are samples that show
              how the board works. They’ll be replaced with real notices from
              the municipality.
            </span>
          </div>
        )}

        {list.length === 0 ? (
          <div className="border border-dashed border-gray-300 bg-gray-50 p-10 text-center text-sm text-gray-600">
            No notices in this category right now. New postings appear here when
            available.
          </div>
        ) : (
          <ul className="space-y-3">
            {list.map(n => {
              const m = META[n.type];
              const Icon = m.icon;
              const doc = noticeDocUrl(n.documentFile);
              return (
                <li key={n.id} className="border border-gray-200 bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={
                          'inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ' +
                          m.tone
                        }
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        {m.label}
                      </span>
                      {n.sample && (
                        <span className="bg-gray-200 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-gray-600">
                          Example
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-500">
                      Posted {fmt(n.posted)}
                    </span>
                  </div>

                  <h2 className="mt-2 font-semibold text-gray-900">
                    {n.title}
                  </h2>
                  <p className="mt-1 text-sm text-gray-600">{n.summary}</p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                    {n.office && (
                      <span className="text-gray-500">{n.office}</span>
                    )}
                    {n.deadline && (
                      <span className="font-medium text-error-700">
                        Deadline: {fmt(n.deadline)}
                      </span>
                    )}
                    {doc && (
                      <a
                        href={doc}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-primary-600 hover:text-primary-700"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Download
                      </a>
                    )}
                    {n.link && (
                      <a
                        href={n.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-primary-600 hover:text-primary-700"
                      >
                        Full notice
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <p className="mt-8 border-t border-gray-100 pt-4 text-xs text-gray-500">
          This board is maintained by the community portal. For the official and
          complete list — especially procurement — check the municipality’s
          official channels and PhilGEPS.
        </p>
      </Section>
    </>
  );
}
