'use client'

import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/lib/i18n'
import { Github, Linkedin, BookOpen } from 'lucide-react'

export function ContactSection() {
  const { t } = useI18n()

  return (
    <section id="contact" className="bg-black section-y" aria-labelledby="contact-heading">
      <div className="container-apple text-center">
        {/* Available indicator */}
        <Reveal>
          <div className="flex items-center justify-center gap-2 mb-8">
            <span
              className="inline-block w-2 h-2 rounded-full bg-[#30D158]"
              style={{ animation: 'pulse 2s ease-in-out infinite' }}
              aria-hidden="true"
            />
            <span className="label-small text-[#30D158]">
              {t('contact.available')}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2
            id="contact-heading"
            className="display text-[#F5F5F7] mb-6 whitespace-pre-line"
          >
            {t('contact.headline')}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="display-body text-[#86868B] max-w-xl mx-auto mb-12">
            {t('contact.sub')}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <a
            href="mailto:hazemhabeb94@gmail.com"
            className="btn btn-primary-dark text-base px-8 py-4 mb-16 inline-flex"
            aria-label="Email Hazem Habeb"
          >
            {t('contact.email_cta')}
          </a>
        </Reveal>

        {/* Social links */}
        <Reveal delay={0.2}>
          <div className="flex items-center justify-center gap-8">
            <a
              href="https://github.com/Hazemhabeb"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-[#86868B] hover:text-[#F5F5F7] transition-colors duration-200"
              aria-label="GitHub profile"
            >
              <Github size={20} strokeWidth={1.5} />
              <span className="text-xs">{t('footer.github')}</span>
            </a>
            <a
              href="https://www.linkedin.com/in/hazem-habeb"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-[#86868B] hover:text-[#F5F5F7] transition-colors duration-200"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={20} strokeWidth={1.5} />
              <span className="text-xs">{t('footer.linkedin')}</span>
            </a>
            <a
              href="https://medium.com/@hazemhabeb94"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-[#86868B] hover:text-[#F5F5F7] transition-colors duration-200"
              aria-label="Medium profile"
            >
              <BookOpen size={20} strokeWidth={1.5} />
              <span className="text-xs">{t('footer.medium')}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
