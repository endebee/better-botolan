import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ChevronDown, HelpCircle, Search } from 'lucide-react';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import SEO from '../components/SEO';
import { faqCategories } from '../data/faqs';

export default function Faq() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqCategories;
    return faqCategories
      .map(cat => ({
        ...cat,
        faqs: cat.faqs.filter(
          f => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
        ),
      }))
      .filter(cat => cat.faqs.length > 0);
  }, [query]);

  const empty = filtered.length === 0;

  return (
    <>
      <SEO
        title="Frequently Asked Questions"
        description="Answers to common questions about services, documents, transparency, emergencies, and this community-run portal for Botolan, Zambales."
      />
      <Section className="p-3 mb-12">
        <Breadcrumbs
          className="mb-8"
          items={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
        />

        <SectionHeading
          level={1}
          kicker="Help"
          title="Frequently asked questions"
          description="Quick answers about services, documents, transparency, and getting help. Can’t find it here? Send us a question through the Feedback form."
        />

        {/* Search */}
        <label className="relative mb-8 block max-w-lg">
          <span className="sr-only">Search questions</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search questions…"
            className="w-full border border-gray-300 py-2.5 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
          />
        </label>

        {empty ? (
          <div className="border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
            <p className="text-sm text-gray-600">
              No questions match “{query}”. Try another term, or{' '}
              <Link
                to="/feedback"
                className="font-medium text-primary-600 hover:text-primary-700"
              >
                ask us directly
              </Link>
              .
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {filtered.map(cat => (
              <section key={cat.id} aria-labelledby={`faq-${cat.id}`}>
                <h2
                  id={`faq-${cat.id}`}
                  className="mb-3 font-display text-lg font-bold text-gray-900"
                >
                  {cat.title}
                </h2>
                <div className="divide-y divide-gray-100 border border-gray-200 bg-white">
                  {cat.faqs.map((f, i) => (
                    <details
                      key={i}
                      open={query.trim().length > 0}
                      className="group"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-semibold text-gray-900 hover:bg-gray-50 [&::-webkit-details-marker]:hidden">
                        <span className="flex items-center gap-2">
                          <HelpCircle
                            className="h-4 w-4 shrink-0 text-primary-600"
                            aria-hidden="true"
                          />
                          {f.q}
                        </span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="px-4 pb-4 pl-10 text-sm leading-relaxed text-gray-600">
                        <p>{f.a}</p>
                        {f.link && (
                          <Link
                            to={f.link.href}
                            className="mt-2 inline-flex items-center gap-1 font-medium text-primary-600 hover:text-primary-700"
                          >
                            {f.link.label}
                            <ArrowRight
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Ask */}
        <div className="mt-10 border border-gray-200 bg-gray-50 p-6">
          <h2 className="text-base font-semibold text-gray-900">
            Didn’t find your answer?
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Send your question through the Feedback form and we’ll help — and
            add common ones to this page.
          </p>
          <Link
            to="/feedback"
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            Ask a question
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
