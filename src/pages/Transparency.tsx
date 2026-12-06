import { Link } from 'react-router';
import {
  ArrowRight,
  Banknote,
  ExternalLink,
  FileText,
  Megaphone,
  ScrollText,
  ShieldCheck,
} from 'lucide-react';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { Heading } from '../components/ui/Heading';
import { Text } from '../components/ui/Text';
import SEO from '../components/SEO';
import { siteConfig } from '../config/site';
import { BUDGET_SITE } from '../lib/budgetApi';
import { DBM_NTA_URL } from '../data/dbmNta';
import {
  recentResolutions,
  RESOLUTIONS_SOURCE,
  RESOLUTIONS_TOTAL,
} from '../data/resolutions';

export default function Transparency() {
  return (
    <>
      <SEO
        title="Transparency"
        description={`Budget, projects, ordinances and public notices for ${siteConfig.name}.`}
        keywords={`${siteConfig.shortName}, transparency, budget, ordinances, full disclosure`}
      />
      <Section className="p-3 mb-12">
        <Breadcrumbs
          className="mb-8"
          items={[{ label: 'Home', href: '/' }, { label: 'Transparency' }]}
        />

        <Heading level={1}>Transparency</Heading>
        <Text className="mt-2 max-w-3xl text-gray-600">
          Public information about how {siteConfig.name} is funded and governed.
          Where a national source exists, we link to it directly so you can
          check the original.
        </Text>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Audited finances: COA Annual Audit Reports (real, independent data) */}
          <article className="border border-gray-200 border-t-4 border-t-primary-600 bg-white p-6">
            <span className="mb-4 inline-flex h-12 w-12 items-center justify-center bg-primary-50 text-primary-700">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-semibold text-gray-900">
              Audited finances
            </h2>
            <p className="mt-2 text-sm text-gray-700">
              Six years of independently audited income, spending and assets
              (2020–2025), with the Commission on Audit's opinion and findings
              for each year.
            </p>
            <Link
              to="/audited-finances"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              View audited finances
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>

          {/* Budget: live, links to our Projects page */}
          <article className="rounded-xl border border-gray-200 border-t-4 border-t-primary-600 bg-white p-6">
            <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
              <Banknote className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-semibold text-gray-900">
              Budget &amp; projects
            </h2>
            <p className="mt-2 text-sm text-gray-700">
              FY2027 national-budget projects that name {siteConfig.shortName},
              drawn live from the BetterGov.ph Budget API.
            </p>
            <Link
              to="/projects"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              View budget projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>

          {/* Ordinances & resolutions: live sample below */}
          <article className="rounded-xl border border-gray-200 border-t-4 border-t-primary-600 bg-white p-6">
            <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
              <ScrollText className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-semibold text-gray-900">
              Ordinances &amp; resolutions
            </h2>
            <p className="mt-2 text-sm text-gray-700">
              Local laws and resolutions passed by the Sangguniang Bayan. A
              recent sample is listed below; the full official register has{' '}
              {RESOLUTIONS_TOTAL} records.
            </p>
            <Link
              to="/ordinances"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              Browse ordinances &amp; resolutions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>

          {/* Public notices: placeholder */}
          <article className="rounded-xl border border-gray-200 border-t-4 border-t-gray-300 bg-white p-6">
            <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
              <Megaphone className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-semibold text-gray-900">
              Public notices
            </h2>
            <p className="mt-2 text-sm text-gray-700">
              Bid notices, hiring announcements and other public postings. This
              section is being built.
            </p>
          </article>

          {/* Full Disclosure Policy explainer */}
          <article className="rounded-xl border border-gray-200 border-t-4 border-t-gray-300 bg-white p-6">
            <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-semibold text-gray-900">
              Full Disclosure Policy
            </h2>
            <p className="mt-2 text-sm text-gray-700">
              Under DILG rules, LGUs publish key budget and finance documents,
              such as the budget, procurement and financial statements. Ask the
              Municipal Hall for Botolan&apos;s Full Disclosure postings.
            </p>
          </article>
        </div>

        <section id="resolutions" className="mt-12">
          <h2 className="text-xl font-bold text-gray-900">
            Recent Sangguniang Bayan resolutions
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-gray-600">
            A recent sample from the official register, which lists{' '}
            {RESOLUTIONS_TOTAL} records across Series 2001-2026. Titles are
            summarized; open the official register for the full text of each.
          </p>
          <ul className="mt-6 space-y-3">
            {recentResolutions.map(res => (
              <li
                key={res.number}
                className="rounded-xl border border-gray-200 bg-white p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-gray-900">{res.number}</h3>
                  <span className="text-sm text-gray-500">
                    {new Date(res.date).toLocaleDateString('en-PH', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-700">{res.summary}</p>
                {res.vote && (
                  <p className="mt-2 text-xs font-medium text-primary-700">
                    {res.vote}
                  </p>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              to="/ordinances"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              Browse all ordinances &amp; resolutions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={RESOLUTIONS_SOURCE}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              View the full official register
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <div className="mt-8 border border-gray-200 bg-gray-50 p-6">
          <h2 className="text-base font-semibold text-gray-900">
            Where this data comes from
          </h2>
          <p className="mt-2 text-sm text-gray-700">
            Every figure in this section is traceable to an official source:
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-gray-700">
            <li>
              <strong>BLGF</strong> — Bureau of Local Government Finance,
              Statement of Receipts and Expenditures (the budget dashboard).
            </li>
            <li>
              <strong>COA</strong> — Commission on Audit Annual Audit Reports,
              2020–2025 (the{' '}
              <Link
                to="/audited-finances"
                className="text-primary-600 underline"
              >
                audited finances
              </Link>
              ).
            </li>
            <li>
              <strong>DBM COMPASS</strong> — National Tax Allotment allocations
              (
              <a
                href={DBM_NTA_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 text-primary-600 underline"
              >
                compass.gov.ph/nta
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              ).
            </li>
            <li>
              <strong>BetterGov.ph Budget API</strong> — national-government
              budget lines (
              <a
                href={`${BUDGET_SITE}/docs`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 text-primary-600 underline"
              >
                docs
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              ).
            </li>
          </ul>
          <p className="mt-3 text-xs text-gray-500">
            The NTA figures reconcile across BLGF, COA and DBM COMPASS to the
            peso. Always verify against the official source documents before
            citing in formal work.
          </p>
        </div>
      </Section>
    </>
  );
}
