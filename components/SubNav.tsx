'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { useI18n } from '@/lib/i18n'

const NAV_LINKS = [
  { key: 'nav.overview', href: '#hero' },
  { key: 'nav.projects', href: '#projects' },
  { key: 'nav.experience', href: '#experience' },
  { key: 'nav.contact', href: '#contact' },
]

export function SubNav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { t, isRTL } = useI18n()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMenuOpen(false)
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      aria-label="Site navigation"
      className={cn(
        'subnav px-5 md:px-8',
        scrolled && 'subnav-scrolled'
      )}
    >
      <div className="container-apple w-full flex items-center justify-between gap-4">
        {/* Name */}
        <button
          onClick={() => scrollTo('#hero')}
          className="text-sm font-semibold text-white tracking-tight shrink-0"
          aria-label="Go to top"
        >
          {t('nav.name')}
        </button>

        {/* Desktop center links */}
        <nav
          aria-label="Section links"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map(({ key, href }) => (
            <button
              key={key}
              onClick={() => scrollTo(href)}
              className="text-[13px] text-[#86868B] hover:text-white transition-colors duration-150 link-underline"
            >
              {t(key)}
            </button>
          ))}
        </nav>

        {/* Right: Hire me pill */}
        <div className="flex items-center gap-3">
          <a
            href="mailto:hazemhabeb94@gmail.com"
            className="btn btn-outline-dark text-[13px] hidden sm:inline-flex"
            aria-label="Hire Hazem Habeb"
          >
            {t('nav.hire')}
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden text-white p-1"
          >
            {menuOpen ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="md:hidden absolute top-12 left-0 right-0 bg-black/95 backdrop-blur-xl border-t border-white/10 px-5 py-4 flex flex-col gap-1"
          role="menu"
        >
          {NAV_LINKS.map(({ key, href }) => (
            <button
              key={key}
              role="menuitem"
              onClick={() => scrollTo(href)}
              className={cn(
                'py-3 text-sm text-[#86868B] hover:text-white transition-colors border-b border-white/5 last:border-0',
                isRTL ? 'text-right' : 'text-left'
              )}
            >
              {t(key)}
            </button>
          ))}
          <a
            href="mailto:hazemhabeb94@gmail.com"
            className="mt-2 btn btn-outline-dark text-[13px] self-start"
          >
            {t('nav.hire')}
          </a>
        </div>
      )}
    </header>
  )
}
