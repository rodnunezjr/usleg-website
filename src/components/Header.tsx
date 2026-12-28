import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { externalLinks, navItems, site } from '../data/site'
import { asset } from '../lib/asset'

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const close = () => setOpen(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const contactHref = `${location.pathname === '/' ? '' : location.pathname}#contact`

  return (
    <header className="sticky top-0 z-50 border-b border-brand-gold/60 bg-brand-ivory">
      <div className="mx-auto flex min-h-[4.5rem] w-full max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:min-h-[5.25rem]">
        <Link to="/" className="flex shrink-0 items-center" aria-label="US LEG home">
          <img
            src={asset(site.logo)}
            alt={site.logoAlt}
            className="h-11 w-auto sm:h-12 lg:h-14"
            width={1200}
            height={443}
          />
        </Link>

        <nav className="hidden items-center gap-1 whitespace-nowrap lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition ${
                  isActive ? 'text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-8' : 'text-brand-slate hover:text-brand-navy'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={contactHref}
            className="px-3 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-brand-slate transition hover:text-brand-navy"
          >
            Contact
          </a>
          <span className="mx-2 h-6 w-px bg-brand-silver/70" />
          <a
            href={externalLinks.memberSite}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-4 py-2 text-[0.72rem] uppercase tracking-[0.16em]"
          >
            {externalLinks.memberSiteLabel}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center text-brand-navy hover:bg-brand-ivory-dark lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            {open ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-brand-gold/40 bg-brand-ivory lg:hidden">
          <nav className="container-x flex flex-col gap-1 py-6" aria-label="Mobile">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={close}
                className={({ isActive }) =>
                  `px-4 py-3 text-sm font-semibold uppercase tracking-[0.16em] ${
                    isActive ? 'bg-brand-navy-deep text-white' : 'text-brand-navy'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a href={contactHref} onClick={close} className="px-4 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-navy">
              Contact
            </a>
            <div className="my-3 h-px bg-brand-gold/50" />
            <a
              href={externalLinks.memberSite}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-2"
            >
              {externalLinks.memberSiteLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
