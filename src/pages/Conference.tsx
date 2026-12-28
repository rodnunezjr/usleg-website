import PageHero from '../components/PageHero'
import Section from '../components/Section'
import { conference } from '../data/site'
import { usePageTitle } from '../lib/usePageTitle'

export default function Conference() {
  usePageTitle('Conference | US LEG')

  return (
    <>
      <PageHero eyebrow={conference.eyebrow} title={conference.title} subtitle={conference.subtitle}>
        <a
          href={conference.hubCta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
        >
          {conference.hubCta.label}
        </a>
      </PageHero>
      <Section tone="white">
        <p className="max-w-3xl font-display text-2xl leading-relaxed text-brand-navy sm:text-3xl">{conference.overview}</p>
      </Section>
      <Section eyebrow="What to expect" title="All chapters, twice a year">
        <div className="grid gap-5 lg:grid-cols-3">
          {conference.points.map((point) => (
            <article key={point.title} className="card-arch p-7">
              <span className="gold-rule" />
              <h2 className="font-display mt-5 text-2xl font-semibold text-brand-navy">{point.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-slate">{point.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <a
            href={conference.hubCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            {conference.hubCta.label}
          </a>
        </div>
      </Section>
    </>
  )
}
