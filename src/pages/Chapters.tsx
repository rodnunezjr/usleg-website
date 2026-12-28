import PageHero from '../components/PageHero'
import Section from '../components/Section'
import { chapters, chaptersPage } from '../data/site'
import { usePageTitle } from '../lib/usePageTitle'

export default function Chapters() {
  usePageTitle('Chapters | US LEG')

  return (
    <>
      <PageHero eyebrow={chaptersPage.eyebrow} title={chaptersPage.title} subtitle={chaptersPage.subtitle} />
      <Section tone="white">
        <p className="mb-10 max-w-3xl text-base leading-relaxed text-brand-slate sm:text-lg">{chaptersPage.cadence}</p>
        <div className="grid gap-5 md:grid-cols-2">
          {chapters.map((chapter, index) => (
            <article key={chapter.id} className="card-arch flex flex-col p-7">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
                  {String(index + 1).padStart(2, '0')} · {chapter.shortName}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-slate">{chapter.region}</p>
              </div>
              <h2 className="font-display mt-4 text-3xl font-semibold text-brand-navy">{chapter.name}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-slate">{chapter.summary}</p>
              <a href="#contact" className="btn-navy mt-6 self-start">
                {chaptersPage.inquireLabel}
              </a>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
