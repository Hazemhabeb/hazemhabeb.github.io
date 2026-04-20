'use client'

import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/lib/i18n'

export function StatSection() {
  const { t } = useI18n()

  return (
    <section
      className="bg-black section-y text-center"
      aria-label="By the numbers"
    >
      <div className="container-apple">
        <Reveal>
          <p className="label-small text-[#86868B] mb-4 tracking-widest">
            By the numbers
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="stat-giant text-[#F5F5F7] leading-none mb-2" aria-label={`${t('stat.number')} ${t('stat.label')}`}>
            {t('stat.number')}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="display-xl text-[#86868B] mb-16">
            {t('stat.label')}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {[
              { value: t('stat.sub1'), label: '' },
              { value: t('stat.sub2'), label: '' },
              { value: t('stat.sub3'), label: '' },
            ].map(({ value }) => (
              <div key={value} className="text-center">
                <p className="text-3xl md:text-4xl font-semibold text-[#F5F5F7] tracking-tight">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
