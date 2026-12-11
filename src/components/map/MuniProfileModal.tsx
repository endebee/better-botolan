import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Star, X } from 'lucide-react';
import { getMuni } from '../../data/zambalesMunicipalities';
import { getMuniProfile } from '../../data/zambalesMuniProfiles';

const fmt = new Intl.NumberFormat('en-PH');

export default function MuniProfileModal({
  slug,
  onClose,
}: {
  slug: string;
  onClose: () => void;
}) {
  const demo = getMuni(slug);
  const profile = getMuniProfile(slug);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const raf = requestAnimationFrame(() => closeRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  if (!demo) return null;
  const change = demo.population2024 - demo.population2015;
  const changePct = ((change / demo.population2015) * 100).toFixed(1);

  const facts: { label: string; value: string }[] = [
    { label: 'PSGC', value: profile?.psgc ?? '—' },
    { label: 'Barangays', value: profile ? String(profile.barangays) : '—' },
    {
      label: 'Income class',
      value: demo.isCity ? 'HUC' : (demo.incomeClass ?? '—'),
    },
    { label: 'Population (2024)', value: fmt.format(demo.population2024) },
    { label: 'Population (2015)', value: fmt.format(demo.population2015) },
    { label: 'Growth', value: `+${fmt.format(change)} (${changePct}%)` },
  ];

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ed-ink/70 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="muni-profile-title"
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto border border-gray-200 border-t-4 border-t-secondary-500 bg-white p-6 shadow-xl"
        onClick={e => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close profile"
          className="absolute right-3 top-3 p-1 text-gray-400 hover:text-gray-900"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary-600">
          {demo.isCity ? 'Highly Urbanized City' : 'Zambales municipality'}
        </p>
        <h2
          id="muni-profile-title"
          className="mt-1 flex flex-wrap items-center gap-2 font-display text-2xl font-bold text-gray-900"
        >
          {demo.name}
          {demo.capital && (
            <span className="inline-flex items-center gap-1 bg-secondary-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-secondary-800">
              <Star className="h-3 w-3" aria-hidden="true" /> Capital
            </span>
          )}
          {slug === 'botolan' && (
            <span className="bg-primary-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary-800">
              Your town
            </span>
          )}
        </h2>
        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
          {facts.map(f => (
            <div key={f.label}>
              <dt className="text-[11px] uppercase tracking-wide text-gray-500">
                {f.label}
              </dt>
              <dd className="font-semibold text-gray-900">{f.value}</dd>
            </div>
          ))}
        </dl>
        {profile?.history && (
          <div className="mt-5 border-t border-gray-100 pt-4">
            <h3 className="mb-1 text-sm font-bold text-gray-900">History</h3>
            <p className="text-sm leading-relaxed text-gray-600">
              {profile.history}
            </p>
          </div>
        )}
        <p className="mt-4 text-[11px] text-gray-400">
          Population: PSA Census. PSGC &amp; barangay count: PSA. History
          compiled from public sources (Wikipedia, DILG Zambales); condensed.
        </p>
      </div>
    </div>,
    document.body
  );
}
