'use client'

import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/lib/i18n'

interface Role {
  titleKey: string
  companyKey: string
  periodKey: string
  bullets: string[]
}

const ROLES: Role[] = [
  { titleKey: 'exp.role1.title', companyKey: 'exp.role1.company', periodKey: 'exp.role1.period', bullets: ['exp.role1.b1', 'exp.role1.b2', 'exp.role1.b3'] },
  { titleKey: 'exp.role2.title', companyKey: 'exp.role2.company', periodKey: 'exp.role2.period', bullets: ['exp.role2.b1', 'exp.role2.b2', 'exp.role2.b3'] },
  { titleKey: 'exp.role3.title', companyKey: 'exp.role3.company', periodKey: 'exp.role3.period', bullets: ['exp.role3.b1', 'exp.role3.b2', 'exp.role3.b3'] },
  { titleKey: 'exp.role4.title', companyKey: 'exp.role4.company', periodKey: 'exp.role4.period', bullets: ['exp.role4.b1', 'exp.role4.b2', 'exp.role4.b3'] },
  { titleKey: 'exp.role5.title', companyKey: 'exp.role5.company', periodKey: 'exp.role5.period', bullets: ['exp.role5.b1', 'exp.role5.b2', 'exp.role5.b3'] },
  { titleKey: 'exp.role6.title', companyKey: 'exp.role6.company', periodKey: 'exp.role6.period', bullets: ['exp.role6.b1', 'exp.role6.b2', 'exp.role6.b3'] },
]

export function ExperienceSection() {
  const { t } = useI18n()

  return (
    <section id="experience" className="bg-[#FBFBFD] section-y border-t border-[#D2D2D7]" aria-labelledby="exp-heading">
      <div className="container-apple">
        <Reveal>
          <h2 id="exp-heading" className="display text-[#1D1D1F] mb-16 whitespace-pre-line">
            {t('exp.headline')}
          </h2>
        </Reveal>

        <div className="space-y-0">
          {ROLES.map((role, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="grid sm:grid-cols-[160px_1fr] gap-x-8 gap-y-2 py-8 border-b border-[#D2D2D7] last:border-0">
                {/* Period */}
                <p className="text-sm text-[#6E6E73] tabular-nums pt-0.5 shrink-0">
                  {t(role.periodKey)}
                </p>

                {/* Role content */}
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-4">
                    <h3 className="text-base font-semibold text-[#1D1D1F]">
                      {t(role.titleKey)}
                    </h3>
                    <span className="text-sm text-[#6E6E73]">
                      — {t(role.companyKey)}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {role.bullets.map((bKey) => (
                      <li key={bKey} className="flex gap-3 text-sm text-[#6E6E73] leading-relaxed">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-[#6E6E73] shrink-0" aria-hidden="true" />
                        {t(bKey)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
