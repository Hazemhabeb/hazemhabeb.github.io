'use client'

import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/lib/i18n'

export function About() {
  const { t } = useI18n()

  return (
    <section id="about" className="bg-[#FBFBFD] section-y border-t border-[#D2D2D7]" aria-labelledby="about-heading">
      <div className="container-apple max-w-[800px]">
        <Reveal>
          <h2 id="about-heading" className="display text-[#1D1D1F] mb-10">
            {t('about.headline')}
          </h2>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={0.05}>
            <p className="display-body text-[#1D1D1F]">
              {t('about.p1')}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="display-body text-[#6E6E73]">
              {t('about.p2')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
