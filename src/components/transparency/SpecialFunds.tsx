import {
  Coins,
  ExternalLink,
  GraduationCap,
  Info,
  Landmark,
  Scale,
  ShieldAlert,
  type LucideIcon,
} from 'lucide-react';
import { specialFunds, type SpecialFund } from '../../data/specialFunds';
import { FDP_PORTAL } from '../../data/disclosureDocs';
import CountUp from '../ui/CountUp';
import Reveal from '../ui/Reveal';

const ICONS: Record<SpecialFund['icon'], LucideIcon> = {
  coins: Coins,
  shield: ShieldAlert,
  school: GraduationCap,
};

const TONES: Record<
  string,
  { border: string; iconBg: string; chip: string; bar: string }
> = {
  'dev-fund': {
    border: 'border-t-primary-600',
    iconBg: 'bg-primary-50 text-primary-700',
    chip: 'bg-primary-100 text-primary-800',
    bar: 'bg-primary-600',
  },
  ldrrmf: {
    border: 'border-t-warning-500',
    iconBg: 'bg-warning-50 text-warning-700',
    chip: 'bg-warning-100 text-warning-800',
    bar: 'bg-warning-500',
  },
  sef: {
    border: 'border-t-accent-500',
    iconBg: 'bg-accent-50 text-accent-700',
    chip: 'bg-accent-100 text-accent-800',
    bar: 'bg-accent-500',
  },
};

export default function SpecialFunds() {
  return (
    <section aria-labelledby="special-funds">
      <div className="mb-4 flex items-center gap-2">
        <Landmark className="h-5 w-5 text-primary-600" aria-hidden="true" />
        <h2
          id="special-funds"
          className="font-display text-xl font-semibold text-gray-900"
        >
          Special Funds
        </h2>
      </div>

      <div className="mb-6 flex items-start gap-2 border border-warning-200 bg-warning-50 p-3 text-sm text-gray-700">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-warning-600"
          aria-hidden="true"
        />
        <span>
          The DILG FDP Portal is sometimes offline. The figures below are
          grounded in law and in Botolan’s audited COA data, so you can still
          see each fund’s mandated amount and what it is for — even when the
          official filing can’t be opened.
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {specialFunds.map((f, i) => {
          const Icon = ICONS[f.icon];
          const tone = TONES[f.id];
          return (
            <Reveal key={f.id} index={i} className="h-full">
              <div
                className={`flex h-full flex-col border border-gray-200 border-t-4 ${tone.border} bg-white p-5`}
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center ${tone.iconBg}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-gray-900">
                  {f.name}
                </h3>
                <span
                  className={`mt-1 inline-flex w-fit px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${tone.chip}`}
                >
                  {f.basisChip}
                </span>

                <div className="mt-3">
                  {f.amount != null ? (
                    <CountUp
                      value={f.amount}
                      className="font-display text-3xl font-bold text-gray-900"
                    />
                  ) : (
                    <span className="font-display text-2xl font-bold text-gray-400">
                      See latest filing
                    </span>
                  )}
                  <p className="mt-0.5 text-xs text-gray-500">
                    {f.amountLabel}
                  </p>
                </div>

                <p className="mt-3 text-xs text-gray-600">
                  <span className="font-semibold text-gray-800">Rule:</span>{' '}
                  {f.formula}
                </p>

                {f.split && (
                  <div className="mt-3">
                    <div
                      className="flex h-2.5 overflow-hidden"
                      role="img"
                      aria-label={`${f.split.a.pct}% ${f.split.a.label}, ${f.split.b.pct}% ${f.split.b.label}`}
                    >
                      <div
                        className={tone.bar}
                        style={{ width: `${f.split.a.pct}%` }}
                      />
                      <div
                        className="bg-warning-300"
                        style={{ width: `${f.split.b.pct}%` }}
                      />
                    </div>
                    <div className="mt-1 flex justify-between text-[10px] text-gray-500">
                      <span>
                        {f.split.a.pct}% {f.split.a.label}
                      </span>
                      <span>
                        {f.split.b.pct}% {f.split.b.label}
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-3 border-l-2 border-gray-200 bg-gray-50 p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-gray-500">
                    What this means
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700">
                    {f.meaning}
                  </p>
                </div>

                {f.coaNote && (
                  <p className="mt-3 text-xs italic text-gray-500">
                    {f.coaNote}
                  </p>
                )}

                <div className="mt-auto pt-4">
                  <p className="flex items-center gap-1.5 text-[11px] text-gray-400">
                    <Scale
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    {f.legalBasis}
                  </p>
                  <a
                    href={FDP_PORTAL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
                  >
                    Official filing (FDP Portal)
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
