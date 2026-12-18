import { CheckCircle2, ExternalLink, FileSearch, Radio } from 'lucide-react';
import type { DisclosureDoc, DocStatus } from '../../data/disclosureDocs';
import CountUp from '../ui/CountUp';

const STATUS: Record<
  DocStatus,
  { label: string; chip: string; icon: typeof CheckCircle2 }
> = {
  figures: {
    label: 'Verified figures',
    chip: 'bg-accent-50 text-accent-700',
    icon: CheckCircle2,
  },
  live: {
    label: 'Live on PhilGEPS',
    chip: 'bg-accent-50 text-accent-700',
    icon: Radio,
  },
  filed: {
    label: 'Official filing',
    chip: 'bg-primary-50 text-primary-700',
    icon: FileSearch,
  },
};

export default function DisclosureCard({ doc }: { doc: DisclosureDoc }) {
  const status = STATUS[doc.status];
  const StatusIcon = status.icon;

  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-[var(--bb-shadow-card)]">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-gray-900">{doc.name}</h3>
        <span
          className={`inline-flex shrink-0 items-center gap-1 px-2 py-0.5 text-[11px] font-semibold ${status.chip}`}
        >
          <StatusIcon className="h-3 w-3" aria-hidden="true" />
          {status.label}
        </span>
      </div>

      <p className="mt-1 text-sm text-gray-600">{doc.description}</p>

      {doc.figures && (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {doc.figures.map(f => (
            <div
              key={f.label}
              className="border-l-2 border-accent-500 bg-gray-50 px-3 py-2"
            >
              <CountUp
                value={f.value}
                className="font-display text-xl font-bold text-gray-900"
              />
              <p className="mt-0.5 text-[11px] leading-tight text-gray-500">
                {f.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {doc.sample && (
        <div className="mt-4 border border-gray-200 bg-gray-50 p-3">
          <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
            Recent example
          </p>
          <p className="mt-1 text-sm font-medium text-gray-800">
            {doc.sample.title}
          </p>
          <p className="mt-0.5 font-display text-base font-bold text-gray-900">
            {doc.sample.amount}
          </p>
          <p className="text-[11px] text-gray-500">{doc.sample.meta}</p>
        </div>
      )}

      <p className="mt-3 flex-1 text-xs leading-relaxed text-gray-500">
        {doc.sourceNote}
      </p>

      <a
        href={doc.sourceUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
      >
        {doc.sourceLabel}
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}
