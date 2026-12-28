import type { ReactNode } from 'react'

type Props = {
  eyebrow?: string
  title: string
  subtitle?: ReactNode
  children?: ReactNode
}

export default function PageHero({ eyebrow, title, subtitle, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy-deep text-white">
      <div className="hero-grid absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute inset-4 border border-brand-gold/40 sm:inset-6" />
      <div className="container-x relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl fade-up">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <div className="gold-rule mt-6" />
          {subtitle && <div className="mt-6 text-base leading-relaxed text-white/80 sm:text-lg">{subtitle}</div>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  )
}
