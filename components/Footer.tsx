'use client'

import { useI18n } from '@/lib/i18n'

const COL1_LINKS = [
  { labelKey: 'footer.projects', href: '#projects' },
  { labelKey: 'footer.experience', href: '#experience' },
  { labelKey: 'footer.contact', href: '#contact' },
]
const COL2_LINKS = [
  { labelKey: 'footer.articles', href: 'https://medium.com/@hazemhabeb94', external: true },
]
const COL3_LINKS = [
  { labelKey: 'footer.github', href: 'https://github.com/Hazemhabeb', external: true },
  { labelKey: 'footer.linkedin', href: 'https://www.linkedin.com/in/hazem-habeb', external: true },
  { labelKey: 'footer.medium', href: 'https://medium.com/@hazemhabeb94', external: true },
  { labelKey: 'footer.email', href: 'mailto:hazemhabeb94@gmail.com' },
]

export function Footer() {
  const { t, lang, setLang } = useI18n()

  const scrollTo = (href: string) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#F5F5F7] border-t border-[#D2D2D7]" aria-label="Site footer">
      <div className="container-apple py-12">
        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-10">
          {/* Work */}
          <nav aria-label={t('footer.col1')}>
            <p className="label-small text-[#6E6E73] mb-4">{t('footer.col1')}</p>
            <ul className="space-y-2">
              {COL1_LINKS.map(({ labelKey, href }) => (
                <li key={labelKey}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="text-sm text-[#1D1D1F] link-underline hover:text-[#0066CC] transition-colors duration-150"
                  >
                    {t(labelKey)}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Writing */}
          <nav aria-label={t('footer.col2')}>
            <p className="label-small text-[#6E6E73] mb-4">{t('footer.col2')}</p>
            <ul className="space-y-2">
              {COL2_LINKS.map(({ labelKey, href, external }) => (
                <li key={labelKey}>
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="text-sm text-[#1D1D1F] link-underline hover:text-[#0066CC] transition-colors duration-150"
                  >
                    {t(labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <nav aria-label={t('footer.col3')}>
            <p className="label-small text-[#6E6E73] mb-4">{t('footer.col3')}</p>
            <ul className="space-y-2">
              {COL3_LINKS.map(({ labelKey, href, external }) => (
                <li key={labelKey}>
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="text-sm text-[#1D1D1F] link-underline hover:text-[#0066CC] transition-colors duration-150"
                  >
                    {t(labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-[#D2D2D7] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#6E6E73]">{t('footer.copy')}</p>

          {/* EN/AR toggle — Apple-style country selector */}
          <div
            className="flex items-center rounded-full border border-[#D2D2D7] overflow-hidden"
            role="group"
            aria-label="Language selector"
          >
            <button
              onClick={() => setLang('en')}
              className={`px-4 py-1.5 text-xs font-medium transition-colors duration-150 ${
                lang === 'en'
                  ? 'bg-[#1D1D1F] text-white'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
              aria-pressed={lang === 'en'}
            >
              {t('footer.lang_en')}
            </button>
            <button
              onClick={() => setLang('ar')}
              className={`px-4 py-1.5 text-xs font-medium transition-colors duration-150 border-l border-[#D2D2D7] ${
                lang === 'ar'
                  ? 'bg-[#1D1D1F] text-white'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
              aria-pressed={lang === 'ar'}
            >
              {t('footer.lang_ar')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
