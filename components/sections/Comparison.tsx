'use client'

import { Check } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const ITEMS = [
  { key: 'cmp.i.speed',      freelance: true,  fulltime: false },
  { key: 'cmp.i.specialist', freelance: true,  fulltime: false },
  { key: 'cmp.i.nooverhead', freelance: true,  fulltime: false },
  { key: 'cmp.i.bilingual',  freelance: true,  fulltime: false },
  { key: 'cmp.i.flexible',   freelance: true,  fulltime: false },
  { key: 'cmp.i.fixed',      freelance: false, fulltime: true  },
  { key: 'cmp.i.longterm',   freelance: false, fulltime: true  },
  { key: 'cmp.i.systems',    freelance: false, fulltime: true  },
]

interface CardProps {
  titleKey: string
  priceKey: string
  isFreelance: boolean
}

function ComparisonCard({ titleKey, priceKey, isFreelance }: CardProps) {
  const { t } = useI18n()

  return (
    <div className={cn('card-light flex flex-col', isFreelance && 'ring-2 ring-[#1D1D1F]')}>
      {isFreelance && (
        <p className="text-xs font-semibold text-[#1D1D1F] uppercase tracking-widest mb-3">
          Recommended
        </p>
      )}
      <h3 className="text-xl font-semibold text-[#1D1D1F] mb-1">{t(titleKey)}</h3>
      <p className="text-sm text-[#6E6E73] mb-6">{t(priceKey)}</p>

      <ul className="space-y-3">
        {ITEMS.map(({ key, freelance, fulltime }) => {
          const included = isFreelance ? freelance : fulltime
          return (
            <li key={key} className="flex items-center gap-3 text-sm">
              {included ? (
                <Check size={14} className="text-[#30D158] shrink-0" aria-label="Included" />
              ) : (
                <span className="w-[14px] text-center text-[#B0B0B5] text-sm leading-none shrink-0 select-none" aria-label="Not included">&mdash;</span>
              )}
              <span className={included ? 'text-[#1D1D1F]' : 'text-[#B0B0B5]'}>
                {t(key)}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function Comparison() {
  const { t } = useI18n()

  return (
    <section className="bg-[#FBFBFD] section-y border-t border-[#D2D2D7]" aria-labelledby="cmp-heading">
      <div className="container-apple">
        <Reveal>
          <h2 id="cmp-heading" className="display text-[#1D1D1F] mb-16 whitespace-pre-line">
            {t('cmp.headline')}
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl">
          <Reveal delay={0.05}>
            <ComparisonCard titleKey="cmp.freelance.title" priceKey="cmp.freelance.price" isFreelance />
          </Reveal>
          <Reveal delay={0.1}>
            <ComparisonCard titleKey="cmp.fulltime.title" priceKey="cmp.fulltime.price" isFreelance={false} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
