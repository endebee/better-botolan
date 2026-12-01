import { type School, schoolSlug } from '../../data/schools';
import { cn } from '../../lib/utils';

/**
 * Real school logos are optional drop-ins. Place a file at
 *   src/assets/school-logos/<slug>.png   (or .jpg / .jpeg / .webp / .svg)
 * and it is picked up automatically at build time (no runtime 404s).
 * Any school without a logo file shows a quiet, level-coded monogram.
 */
const logoModules = import.meta.glob(
  '../../assets/school-logos/*.{png,jpg,jpeg,webp,svg}',
  { eager: true, import: 'default' }
) as Record<string, string>;

const logoBySlug: Record<string, string> = {};
for (const [path, url] of Object.entries(logoModules)) {
  const file = path.split('/').pop() ?? '';
  const slug = file.replace(/\.[^.]+$/, '');
  logoBySlug[slug] = url;
}

// Words to drop when building a monogram, so initials stay meaningful.
const STOP = new Set([
  'of',
  'the',
  'and',
  'de',
  'del',
  'a',
  'inc',
  'school',
  'schools',
]);

function monogram(name: string): string {
  const words = name
    .replace(/[().,'’-]/g, ' ')
    .split(/\s+/)
    .filter(w => w && !STOP.has(w.toLowerCase()));
  const picks = (words.length ? words : name.split(/\s+/))
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() ?? '');
  return (picks.join('') || '?').slice(0, 2);
}

// Quiet, level-coded tile tones (editorial palette).
const TONE: Record<School['level'], string> = {
  Elementary: 'bg-primary-50 text-primary-800',
  Secondary: 'bg-gray-100 text-primary-900',
  Integrated: 'bg-accent-50 text-accent-700',
  Other: 'bg-gray-100 text-gray-700',
};

export default function SchoolLogo({
  school,
  className,
}: {
  school: School;
  className?: string;
}) {
  const url = logoBySlug[schoolSlug(school.name)];

  if (url) {
    return (
      <img
        src={url}
        alt={`${school.name} logo`}
        width={36}
        height={36}
        loading="lazy"
        className={cn(
          'h-9 w-9 shrink-0 border border-gray-200 bg-white object-contain p-0.5',
          className
        )}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex h-9 w-9 shrink-0 items-center justify-center text-xs font-bold tracking-tight',
        TONE[school.level],
        className
      )}
    >
      {monogram(school.name)}
    </span>
  );
}
