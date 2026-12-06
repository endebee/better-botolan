import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Receipt,
  Search,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useTranslation } from '../../hooks/useTranslation';

/** First-run welcome. Completing it also satisfies the community-run
 *  disclaimer (this flow replaces the standalone DisclaimerModal). */
const SEEN_KEY = 'bb-onboarding:v1';
const DISCLAIMER_KEY = 'bb-disclaimer-ack:v1';
const TOUR_SEEN_KEY = 'bb-tour-seen';
const START_TOUR_EVENT = 'bb-start-tour';

function read(key: string): boolean {
  try {
    return localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}
function write(key: string): void {
  try {
    localStorage.setItem(key, '1');
  } catch {
    /* storage unavailable — show once per load, no persistence */
  }
}

type Screen = {
  icon: LucideIcon;
  title: string;
  body: string;
  /** Optional emphasised note (used for the community-run disclaimer). */
  note?: string;
};

type Copy = {
  screens: Screen[];
  skip: string;
  back: string;
  next: string;
  takeTour: string;
  explore: string;
  stepLabel: (n: number, total: number) => string;
  dialogLabel: string;
};

const EN: Copy = {
  dialogLabel: 'Welcome to Better Botolan',
  skip: 'Skip',
  back: 'Back',
  next: 'Next',
  takeTour: 'Take a quick tour',
  explore: 'Explore on my own',
  stepLabel: (n, total) => `Step ${n} of ${total}`,
  screens: [
    {
      icon: Building2,
      title: 'Welcome to Better Botolan',
      body: 'Your community-built gateway to the Municipality of Botolan — services, transparency, offices, and barangays, all in one place.',
      note: 'This is a community-run portal, not the official LGU website. Information is compiled from public sources to make it easier to find.',
    },
    {
      icon: Search,
      title: 'Find what you need, fast',
      body: 'Search any service, office, barangay, or record — like “barangay clearance” or “budget” — or browse Services by category.',
    },
    {
      icon: Receipt,
      title: 'See where the money goes',
      body: 'Transparency holds the budget, the independently audited COA finances, the town’s projects, and the Citizen’s Charter — all in plain language.',
    },
    {
      icon: Users,
      title: 'Offices, officials & help',
      body: 'Look up any municipal office or elected official in the Directory, and find help whenever you need it. You can replay this anytime from the help button.',
    },
  ],
};

const FIL: Copy = {
  dialogLabel: 'Maligayang pagdating sa Better Botolan',
  skip: 'Laktawan',
  back: 'Bumalik',
  next: 'Susunod',
  takeTour: 'Mag-tour muna',
  explore: 'Mag-explore nang mag-isa',
  stepLabel: (n, total) => `Hakbang ${n} ng ${total}`,
  screens: [
    {
      icon: Building2,
      title: 'Maligayang pagdating sa Better Botolan',
      body: 'Ang gawa-ng-komunidad na portal para sa Bayan ng Botolan — mga serbisyo, transparency, opisina, at barangay, nasa iisang lugar.',
      note: 'Ito ay portal na pinapatakbo ng komunidad, hindi ang opisyal na website ng LGU. Ang impormasyon ay hango sa mga pampublikong mapagkukunan para mas madaling mahanap.',
    },
    {
      icon: Search,
      title: 'Mabilis na hanapin ang kailangan mo',
      body: 'Maghanap ng kahit anong serbisyo, opisina, barangay, o rekord — tulad ng “barangay clearance” o “budget” — o i-browse ang mga Serbisyo ayon sa kategorya.',
    },
    {
      icon: Receipt,
      title: 'Tingnan kung saan napupunta ang pera',
      body: 'Nasa Transparency ang badyet, ang independiyenteng na-audit na pinansya ng COA, ang mga proyekto ng bayan, at ang Citizen’s Charter — sa simpleng wika.',
    },
    {
      icon: Users,
      title: 'Mga opisina, opisyal, at tulong',
      body: 'Hanapin ang kahit anong opisina ng munisipyo o inihalal na opisyal sa Directory, at humanap ng tulong anumang oras. Maaari itong ulitin sa help button.',
    },
  ],
};

export default function Onboarding() {
  const { currentLanguage } = useTranslation();
  const cl = (currentLanguage || 'en').toLowerCase();
  const copy = cl.startsWith('fil') || cl.startsWith('sbl') ? FIL : EN;
  const { screens } = copy;
  const total = screens.length;

  const [open, setOpen] = useState(() => !read(SEEN_KEY));
  const [step, setStep] = useState(0);
  const primaryRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const finish = useCallback((startTour: boolean) => {
    write(SEEN_KEY);
    write(DISCLAIMER_KEY); // this flow covers the community-run acknowledgment
    if (!startTour) write(TOUR_SEEN_KEY); // don't auto-nag with the tour
    setOpen(false);
    if (startTour) {
      // Let the GuidedTour pick it up on the next tick.
      window.dispatchEvent(new CustomEvent(START_TOUR_EVENT));
    }
  }, []);

  // Lock body scroll + focus the dialog while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const raf = requestAnimationFrame(() => primaryRef.current?.focus());
    return () => {
      document.body.style.overflow = prev;
      cancelAnimationFrame(raf);
    };
  }, [open]);

  // Escape closes (treated as "explore on my own").
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, finish]);

  if (!open) return null;

  const isLast = step === total - 1;
  const s = screens[step];
  const Icon = s.icon;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ed-ink/70 p-4"
      onClick={() => finish(false)}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bb-onboarding-title"
        className="relative w-full max-w-lg border border-gray-200 bg-white shadow-xl motion-safe:animate-[fadeIn_200ms_ease-out]"
        onClick={e => e.stopPropagation()}
      >
        {/* Skip / close */}
        <button
          type="button"
          onClick={() => finish(false)}
          className="absolute right-3 top-3 inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-gray-500 hover:text-gray-900"
        >
          {copy.skip}
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <div className="px-7 pb-6 pt-10">
          {/* Icon */}
          <div className="flex h-12 w-12 items-center justify-center bg-primary-50 text-primary-700">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>

          <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-gray-400">
            {copy.stepLabel(step + 1, total)}
          </p>
          <h2
            id="bb-onboarding-title"
            className="mt-1 font-display text-2xl font-bold text-gray-900"
          >
            {s.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.body}</p>

          {s.note && (
            <p className="mt-4 border-l-2 border-primary-300 bg-gray-50 px-3 py-2 text-xs leading-relaxed text-gray-600">
              {s.note}
            </p>
          )}
        </div>

        {/* Footer: progress dots + controls */}
        <div className="flex items-center justify-between gap-3 border-t border-gray-100 px-7 py-4">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {screens.map((_, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={cn(
                  'h-1.5 rounded-full transition-all',
                  i === step ? 'w-5 bg-primary-600' : 'w-1.5 bg-gray-300'
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep(n => Math.max(0, n - 1))}
                className="inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {copy.back}
              </button>
            )}
            {!isLast ? (
              <button
                ref={primaryRef}
                type="button"
                onClick={() => setStep(n => Math.min(total - 1, n + 1))}
                className="inline-flex items-center gap-1 bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
              >
                {copy.next}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => finish(false)}
                  className="px-3 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900"
                >
                  {copy.explore}
                </button>
                <button
                  ref={primaryRef}
                  type="button"
                  onClick={() => finish(true)}
                  className="bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
                >
                  {copy.takeTour}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
