import type { ElementType, ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';
import { cn } from '../../lib/utils';

type RevealProps = {
  children: ReactNode;
  /** Stagger order within a group; each step adds 70ms of delay. */
  index?: number;
  /** Render as a different element (e.g. "li", "section"). Defaults to div. */
  as?: ElementType;
  className?: string;
};

/**
 * Fades and lifts its children into place the first time they scroll into
 * view. When the visitor prefers reduced motion the content is shown
 * immediately with no transition (handled inside useReveal).
 */
export default function Reveal({
  children,
  index = 0,
  as: Tag = 'div',
  className,
}: RevealProps) {
  const { ref, shown } = useReveal<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={cn(
        'transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none',
        shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        className
      )}
      style={
        shown ? { transitionDelay: `${Math.min(index, 8) * 70}ms` } : undefined
      }
    >
      {children}
    </Tag>
  );
}
