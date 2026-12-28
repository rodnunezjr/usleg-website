import { Link } from 'react-router-dom'
import Section from '../components/Section'
import { chapters, home } from '../data/site'
import { usePageTitle } from '../lib/usePageTitle'

export default function Home() {
  usePageTitle('US LEG | US Leadership Executive Group')

  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-navy-deep text-white">
        <div className="hero-grid absolute inset-0 -z-10" />
        <div className="pointer-events-none absolute inset-4 border border-brand-gold/40 sm:inset-6 lg:inset-8" />
        <div className="container-x relative grid min-h-[78svh] items-center gap-12 py-20 lg:grid-cols-12 lg:py-24">
          <div className="fade-up lg:col-span-8">
            <p className="eyebrow">{home.eyebrow}</p>
            <h1 className="font-display mt-5 max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {home.heroTitle}
            </h1>
            <div className="gold-rule mt-7" />
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{home.heroText}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to={home.primaryCta.to} className="btn-gold">
                {home.primaryCta.label}
              </Link>
              <Link to={home.secondaryCta.to} className="btn-outline-light">
                {home.secondaryCta.label}
              </Link>
            </div>
          </div>
          <aside className="hidden border border-brand-gold/35 bg-white/5 p-8 lg:col-span-4 lg:block">
            <p className="eyebrow">The forum</p>
            <p className="font-display mt-4 text-3xl font-semibold leading-snug">CEOs and Presidents, in conversation with their peers.</p>
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              Monthly lunch meetings. Member-chosen topics and speakers. All-chapter conferences in June and December.
            </p>
          </aside>
        </div>
      </section>

      <section className="border-b border-brand-gold/40 bg-brand-ivory">
        <div className="container-x grid grid-cols-2 divide-x divide-y divide-brand-silver/40 lg:grid-cols-4 lg:divide-y-0">
          {home.stats.map(({ value, label }) => (
            <div key={label} className="px-4 py-8 text-center sm:px-6">
              <p className="font-display text-3xl font-semibold text-brand-navy sm:text-4xl">{value}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-slate">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <Section eyebrow={home.whoWeAre.eyebrow} title={home.whoWeAre.title} intro={home.whoWeAre.intro} tone="white">
        <div className="grid gap-5 md:grid-cols-3">
          {home.whoWeAre.pillars.map((pillar) => (
            <article key={pillar.title} className="card-arch flex flex-col p-7">
              <span className="gold-rule" />
              <h3 className="font-display mt-5 text-2xl font-semibold text-brand-navy">{pillar.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-slate">{pillar.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow={home.chaptersPreview.eyebrow}
        title={home.chaptersPreview.title}
        intro={home.chaptersPreview.intro}
      >
        <div className="flex flex-wrap justify-center gap-4">
          {chapters.map((chapter, index) => (
            <article key={chapter.id} className="card-arch w-full p-6 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-slate">{chapter.region}</p>
              </div>
              <h3 className="font-display mt-4 text-2xl font-semibold text-brand-navy">{chapter.name}</h3>
              <p className="mt-1 text-sm font-semibold text-brand-slate">{chapter.shortName}</p>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <Link to={home.chaptersPreview.cta.to} className="btn-outline">
            {home.chaptersPreview.cta.label}
          </Link>
        </div>
      </Section>

      <Section
        tone="navy"
        eyebrow={home.conferenceCallout.eyebrow}
        title={home.conferenceCallout.title}
        intro={home.conferenceCallout.body}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to={home.conferenceCallout.primaryCta.to} className="btn-gold">
            {home.conferenceCallout.primaryCta.label}
          </Link>
          <a
            href={home.conferenceCallout.secondaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-light"
          >
            {home.conferenceCallout.secondaryCta.label}
          </a>
        </div>
      </Section>

      <section className="bg-brand-gold">
        <div className="container-x flex flex-col items-start justify-between gap-6 py-12 text-white lg:flex-row lg:items-center">
          <h2 className="font-display max-w-2xl text-3xl font-semibold sm:text-4xl">{home.ctaBanner.title}</h2>
          <a href="#contact" className="btn bg-brand-navy-deep text-white hover:bg-brand-navy">
            {home.ctaBanner.cta}
          </a>
        </div>
      </section>
    </>
  )
}
