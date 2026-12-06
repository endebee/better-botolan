import {
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { ArrowLeft, ArrowRight, HelpCircle, X } from 'lucide-react';

const SEEN_KEY = 'bb-tour-seen';

type Step = {
  target: string;
  fallback?: string;
  title: string;
  body: string;
};

/**
 * Steps point at real elements by their data-tour attribute. On narrow screens
 * the desktop nav is hidden, so each nav step falls back to the menu button.
 */
const STEPS: Step[] = [
  {
    target: '[data-tour="search"]',
    fallback: '[data-tour="menu"]',
    title: 'Start by searching',
    body: 'Type any service, office, barangay, or record here — like "barangay clearance" or "budget" — and go straight to it.',
  },
  {
    target: '[data-tour="services"]',
    fallback: '[data-tour="menu"]',
    title: 'Browse services',
    body: 'Not sure what to search for? Open Services to browse by category — health, business permits, civil registry, real property, and more.',
  },
  {
    target: '[data-tour="transparency"]',
    fallback: '[data-tour="menu"]',
    title: 'See where the money goes',
    body: "Transparency holds the budget, the independently audited finances from the Commission on Audit, and the town's projects — in plain language.",
  },
  {
    target: '[data-tour="transparency"]',
    fallback: '[data-tour="menu"]',
    title: "Citizen's Charter",
    body: "Inside Transparency you'll also find the Citizen's Charter — exactly what to bring, the fees, and how long each government service should take.",
  },
  {
    target: '[data-tour="government"]',
    fallback: '[data-tour="menu"]',
    title: 'Find offices & officials',
    body: 'Government lists the municipal offices, departments, and your elected officials, with how to reach each one.',
  },
  {
    target: '[data-tour="government"]',
    fallback: '[data-tour="menu"]',
    title: 'Directory',
    body: 'Inside Government, the Directory lets you look up any office or official and exactly how to contact them.',
  },
  {
    target: '[data-tour="help"]',
    title: 'Take it again anytime',
    body: "That's the tour! You can replay it whenever you like from this Help button.",
  },
];

const ONBOARDING_KEY = 'bb-onboarding:v1';
const START_TOUR_EVENT = 'bb-start-tour';

/** Whether the first-run onboarding has been completed. The onboarding flow is
 *  what offers the tour to brand-new visitors, so the auto-welcome below only
 *  fires once onboarding is done (otherwise both would appear at once). */
function onboardingDone(): boolean {
  try {
    return localStorage.getItem(ONBOARDING_KEY) === '1';
  } catch {
    return false;
  }
}

function readSeen(): boolean {
  try {
    return localStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}
function writeSeen(): void {
  try {
    localStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* storage unavailable — tour simply shows again next time */
  }
}

function findTarget(s: Step): HTMLElement | null {
  const primary = document.querySelector<HTMLElement>(s.target);
  if (primary && primary.offsetParent !== null) return primary;
  if (s.fallback) {
    const fb = document.querySelector<HTMLElement>(s.fallback);
    if (fb && fb.offsetParent !== null) return fb;
  }
  return primary;
}

const TOOLTIP_W = () => Math.min(384, window.innerWidth - 32);

function tooltipStyle(rect: DOMRect | null): CSSProperties {
  const w = typeof window !== 'undefined' ? TOOLTIP_W() : 360;
  if (!rect) {
    return {
      top: '50%',
      left: '50%',
      width: w,
      transform: 'translate(-50%, -50%)',
    };
  }
  const below = rect.bottom + 240 < window.innerHeight;
  let left = rect.left + rect.width / 2 - w / 2;
  left = Math.max(16, Math.min(left, window.innerWidth - w - 16));
  return below
    ? { top: rect.bottom + 14, left, width: w }
    : { top: rect.top - 14, left, width: w, transform: 'translateY(-100%)' };
}

export default function GuidedTour() {
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [showWelcome, setShowWelcome] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [reduce] = useState(
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );

  // First-visit welcome prompt, once — but only after onboarding is done, since
  // the onboarding flow is what offers the tour to brand-new visitors.
  useEffect(() => {
    if (readSeen() || !onboardingDone()) return;
    const t = setTimeout(() => setShowWelcome(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const start = useCallback(() => {
    setShowWelcome(false);
    setStep(0);
    setActive(true);
  }, []);

  // Let the onboarding flow (or anything else) start the tour on demand.
  useEffect(() => {
    const onStart = () => start();
    window.addEventListener(START_TOUR_EVENT, onStart);
    return () => window.removeEventListener(START_TOUR_EVENT, onStart);
  }, [start]);

  const end = useCallback(() => {
    setActive(false);
    setRect(null);
    writeSeen();
  }, []);

  const dismissWelcome = useCallback(() => {
    setShowWelcome(false);
    writeSeen();
  }, []);

  // Measure the current step's target (after scrolling it into view).
  useEffect(() => {
    if (!active) return;
    const raf = requestAnimationFrame(() => {
      const el = findTarget(STEPS[step]);
      if (!el) {
        setRect(null);
        return;
      }
      el.scrollIntoView({
        block: 'center',
        inline: 'center',
        behavior: 'auto',
      });
      requestAnimationFrame(() => setRect(el.getBoundingClientRect()));
    });
    return () => cancelAnimationFrame(raf);
  }, [active, step]);

  // Keep the highlight aligned while scrolling or resizing.
  useEffect(() => {
    if (!active) return;
    const update = () => {
      const el = findTarget(STEPS[step]);
      if (el) setRect(el.getBoundingClientRect());
    };
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [active, step]);

  // Focus the primary action each step; keyboard controls.
  useEffect(() => {
    if (!active) return;
    nextRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') end();
      else if (e.key === 'ArrowRight')
        setStep(s => Math.min(s + 1, STEPS.length - 1));
      else if (e.key === 'ArrowLeft') setStep(s => Math.max(s - 1, 0));
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active, step, end]);

  const isLast = step === STEPS.length - 1;
  const s = STEPS[step];

  return (
    <>
      {/* Help button — always available to (re)start the tour */}
      {!showWelcome && (
        <button
          type="button"
          data-tour="help"
          onClick={start}
          aria-label="Take a guided tour of this website"
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-primary-700 shadow-[var(--bb-shadow-card)] hover:bg-gray-50"
        >
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Take a tour</span>
        </button>
      )}

      {/* First-visit welcome prompt */}
      {showWelcome && !active && (
        <div
          role="dialog"
          aria-label="Welcome"
          className="fixed bottom-5 left-1/2 z-40 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 border border-gray-200 bg-white p-4 shadow-[var(--bb-shadow-lift)]"
        >
          <p className="font-display text-base font-bold text-gray-900">
            New here?
          </p>
          <p className="mt-1 text-sm text-gray-700">
            Take a quick tour of how to find services, records, and offices on
            this site.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={start}
              className="flex-1 bg-primary-600 px-3 py-2 text-sm font-semibold text-white hover:bg-primary-700"
            >
              Start the tour
            </button>
            <button
              type="button"
              onClick={dismissWelcome}
              className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              No thanks
            </button>
          </div>
        </div>
      )}

      {/* Spotlight overlay */}
      {active && (
        <div className="fixed inset-0" style={{ zIndex: 60 }}>
          {/* Click blocker (and full dim when no target is found) */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={rect ? undefined : { background: 'rgba(8, 40, 110, 0.65)' }}
          />
          {/* Spotlight hole */}
          {rect && (
            <div
              aria-hidden="true"
              style={{
                position: 'fixed',
                top: rect.top - 6,
                left: rect.left - 6,
                width: rect.width + 12,
                height: rect.height + 12,
                boxShadow: '0 0 0 9999px rgba(8, 40, 110, 0.65)',
                border: '2px solid #ffffff',
                pointerEvents: 'none',
                transition: reduce ? 'none' : 'all 0.2s ease',
              }}
            />
          )}
          {/* Tooltip */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label={s.title}
            className="fixed border border-gray-200 bg-white p-4 shadow-[var(--bb-shadow-lift)]"
            style={tooltipStyle(rect)}
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary-600">
                Step {step + 1} of {STEPS.length}
              </p>
              <button
                type="button"
                onClick={end}
                aria-label="Close tour"
                className="-m-1 p-1 text-gray-500 hover:text-gray-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <h2 className="mt-1 font-display text-lg font-bold text-gray-900">
              {s.title}
            </h2>
            <p className="mt-1 text-sm text-gray-700">{s.body}</p>
            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={end}
                className="text-sm font-medium text-gray-500 hover:text-gray-700"
              >
                Skip
              </button>
              <div className="flex items-center gap-2">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep(v => v - 1)}
                    className="inline-flex items-center gap-1 border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </button>
                )}
                <button
                  ref={nextRef}
                  type="button"
                  onClick={() => (isLast ? end() : setStep(v => v + 1))}
                  className="inline-flex items-center gap-1 bg-primary-600 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-primary-700"
                >
                  {isLast ? 'Done' : 'Next'}
                  {!isLast && (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
