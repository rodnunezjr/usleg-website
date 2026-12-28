import PageHero from '../components/PageHero'
import Section from '../components/Section'
import { about } from '../data/site'
import { usePageTitle } from '../lib/usePageTitle'

export default function About() {
  usePageTitle('About Us | US LEG')

  return (
    <>
      <PageHero eyebrow={about.eyebrow} title={about.title} subtitle={about.subtitle} />
      <Section tone="white">
        <div className="max-w-3xl">
          <p className="font-display text-2xl leading-relaxed text-brand-navy sm:text-3xl">{about.story}</p>
        </div>
      </Section>
      <Section eyebrow="How US LEG works" title="Peer meetings, guided by the members">
        <div className="grid gap-5 lg:grid-cols-3">
          {about.sections.map((section) => (
            <article key={section.title} className="card-arch p-7">
              <span className="gold-rule" />
              <h2 className="font-display mt-5 text-2xl font-semibold text-brand-navy">{section.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-slate">{section.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <a
            href={about.sisterCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            {about.sisterCta.label}
          </a>
        </div>
      </Section>
    </>
  )
}
