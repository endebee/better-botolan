import { type ReactNode, useState } from 'react';
import { BadgeCheck, ChevronDown, ExternalLink } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import { initials, leaders, type Leader } from '../../data/leaders';

/** The chain of government serving Botolan — the levels shown as cards are active. */
const chain: { title: string; note: string; active: boolean }[] = [
  {
    title: 'National Government',
    note: "National laws and budget; Botolan's voice in Congress is its district representative.",
    active: false,
  },
  {
    title: 'Province of Zambales',
    note: 'Provincial services, led by the Provincial Governor.',
    active: true,
  },
  {
    title: 'Zambales 2nd District',
    note: 'Represented in the House of Representatives, which includes Botolan.',
    active: true,
  },
  {
    title: 'Municipality of Botolan',
    note: 'Run day-to-day by the Mayor and Vice Mayor.',
    active: true,
  },
  {
    title: 'Sangguniang Bayan',
    note: 'The municipal council that passes local ordinances, presided by the Vice Mayor.',
    active: false,
  },
  {
    title: '31 Barangays',
    note: 'Each led by its own elected Punong Barangay (barangay captain).',
    active: false,
  },
];

function LeaderPhoto({ leader }: { leader: Leader }) {
  const [failed, setFailed] = useState(false);
  const showImage = leader.photo && !failed;

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-primary-800">
      {showImage ? (
        <img
          src={`/leaders/${leader.photo}`}
          alt={`${leader.name}, ${leader.position}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <span
            aria-hidden="true"
            className="font-display text-6xl font-semibold text-white/90"
          >
            {initials(leader.name)}
          </span>
          <span className="sr-only">{leader.name} — photo to be added</span>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
        <span className="inline-block bg-primary-700 px-2.5 py-1 text-xs font-semibold text-white">
          {leader.position}
        </span>
      </div>
    </div>
  );
}

function LeaderCard({ leader, index }: { leader: Leader; index: number }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const accent =
    leader.tier === 1 ? 'border-t-primary-900' : 'border-t-primary-600';
  return (
    <div
      ref={ref}
      className={`group overflow-hidden border border-t-4 border-gray-200 ${accent} bg-white transition hover:-translate-y-1 hover:border-primary-300`}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(16px)',
        transition: `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s`,
      }}
    >
      <LeaderPhoto leader={leader} />
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold leading-tight text-gray-900">
          {leader.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-primary-700">
          {leader.scope}
        </p>
        {leader.party && (
          <p className="mt-2 inline-flex items-center gap-1 text-xs text-gray-500">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {leader.party}
          </p>
        )}
        {leader.note && (
          <p className="mt-3 text-sm leading-relaxed text-gray-700">
            {leader.note}
          </p>
        )}
        {leader.sourceUrl && (
          <a
            href={leader.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-xs text-gray-500 underline hover:text-primary-700"
          >
            Source
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

function TierLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="bb-kicker">{children}</span>
      <span className="h-px flex-1 bg-gray-200" aria-hidden="true" />
    </div>
  );
}

/** The governance chain, drawn as a connected vertical ladder. */
function GovernanceChain() {
  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="border border-gray-200 bg-gray-50 p-5">
        <TierLabel>How Botolan is governed</TierLabel>
        <ol>
          {chain.map((c, i) => (
            <li key={c.title} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span
                  aria-hidden="true"
                  className={`mt-1 h-3.5 w-3.5 shrink-0 border-2 ${
                    c.active
                      ? 'border-primary-600 bg-primary-600'
                      : 'border-gray-300 bg-white'
                  }`}
                />
                {i < chain.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="w-px flex-1 bg-gray-300"
                  />
                )}
              </div>
              <div className={i < chain.length - 1 ? 'pb-5' : ''}>
                <p
                  className={`text-sm font-semibold ${
                    c.active ? 'text-gray-900' : 'text-gray-500'
                  }`}
                >
                  {c.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
                  {c.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}

/**
 * Officials shown as an authority hierarchy: a governance chain on the left,
 * the province & district tier on top of the municipal tier on the right.
 */
export default function LeadersGrid() {
  const tier1 = leaders.filter(l => l.tier === 1);
  const tier2 = leaders.filter(l => l.tier === 2);

  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
      <GovernanceChain />

      <div>
        <TierLabel>Province &amp; District</TierLabel>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {tier1.map((l, i) => (
            <LeaderCard key={l.name} leader={l} index={i} />
          ))}
        </div>

        {/* Connector down to the municipal tier */}
        <div className="my-6 flex flex-col items-center" aria-hidden="true">
          <span className="h-8 w-px bg-gray-300" />
          <ChevronDown className="-mt-1 h-5 w-5 text-gray-400" />
        </div>

        <TierLabel>Municipality</TierLabel>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {tier2.map((l, i) => (
            <LeaderCard key={l.name} leader={l} index={i + tier1.length} />
          ))}
        </div>
      </div>
    </div>
  );
}
