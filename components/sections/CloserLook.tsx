'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

interface Tab {
  id: string
  labelKey: string
  descKey: string
  Visual: React.FC
}

const ArchVisual: React.FC = () => (
  <svg width="100%" height="220" viewBox="0 0 320 220" fill="none" aria-hidden="true">
    {[
      [10, 10, 300, 'View Layer', '#2997FF44', '#2997FF'],
      [20, 70, 280, 'ViewModel Layer', '#30D15844', '#30D158'],
      [30, 130, 260, 'Model / Data Layer', '#FF9F0A44', '#FF9F0A'],
    ].map(([x, y, w, label, bg, stroke], i) => (
      <g key={i}>
        <rect x={x as number} y={y as number} width={w as number} height="44" rx="8" fill={bg as string} stroke={stroke as string} strokeWidth="1"/>
        <text x={(x as number) + (w as number) / 2} y={(y as number) + 27} textAnchor="middle" fontSize="12" fill={stroke as string} fontFamily="-apple-system,sans-serif">{label as string}</text>
      </g>
    ))}
    <path d="M160 54 L160 70" stroke="#424245" strokeWidth="1.5" strokeDasharray="3 2"/>
    <path d="M160 114 L160 130" stroke="#424245" strokeWidth="1.5" strokeDasharray="3 2"/>
  </svg>
)

const TestingVisual: React.FC = () => (
  <svg width="100%" height="220" viewBox="0 0 320 220" fill="none" aria-hidden="true">
    {[
      [85, 10, 150, 80, 'Unit Tests\n(ViewModel)', '#30D158'],
      [60, 108, 200, 50, 'Integration Tests', '#2997FF'],
      [20, 172, 280, 40, 'XCUITest — Critical User Flows', '#FF9F0A'],
    ].map(([x, y, w, h, label, color], i) => (
      <g key={i}>
        <rect x={x as number} y={y as number} width={w as number} height={h as number} rx="7" fill={`${color as string}22`} stroke={color as string} strokeWidth="1"/>
        <text x={(x as number) + (w as number) / 2} y={(y as number) + (h as number) / 2 + 4} textAnchor="middle" fontSize="10" fill={color as string} fontFamily="-apple-system,sans-serif">{(label as string).split('\n')[0]}</text>
      </g>
    ))}
  </svg>
)

const NetworkVisual: React.FC = () => (
  <svg width="100%" height="220" viewBox="0 0 320 220" fill="none" aria-hidden="true">
    <circle cx="160" cy="110" r="28" fill="#1D1D1F" stroke="#2997FF" strokeWidth="1.5"/>
    <text x="160" y="114" textAnchor="middle" fontSize="10" fill="#2997FF" fontFamily="-apple-system,sans-serif">Protocol</text>
    {[
      [50, 50, 'GraphQL'],
      [260, 50, 'REST'],
      [50, 170, 'Socket.IO'],
    ].map(([cx, cy, label]) => (
      <g key={label as string}>
        <circle cx={cx as number} cy={cy as number} r="24" fill="#1A1A1A" stroke="#424245" strokeWidth="1"/>
        <text x={cx as number} y={(cy as number) + 4} textAnchor="middle" fontSize="9" fill="#86868B" fontFamily="-apple-system,sans-serif">{label as string}</text>
        <line x1={cx as number > 160 ? (cx as number) - 24 : (cx as number) + 24} y1={cy as number} x2={cx as number > 160 ? 188 : 132} y2={110} stroke="#424245" strokeWidth="1" strokeDasharray="3 2"/>
      </g>
    ))}
  </svg>
)

const DataVisual: React.FC = () => (
  <svg width="100%" height="220" viewBox="0 0 320 220" fill="none" aria-hidden="true">
    {[
      [40, 30, 'Firebase', '#FF9F0A', 'Realtime'],
      [140, 30, 'Realm', '#8B5CF6', 'Offline'],
      [240, 30, 'CoreData', '#2997FF', 'Complex'],
    ].map(([x, y, name, color, sub]) => (
      <g key={name as string}>
        <ellipse cx={(x as number) + 20} cy={(y as number) + 10} rx="20" ry="8" fill={`${color as string}33`} stroke={color as string} strokeWidth="1"/>
        <rect x={x as number} y={(y as number) + 10} width="40" height="50" rx="0" fill={`${color as string}11`} stroke={color as string} strokeWidth="1"/>
        <ellipse cx={(x as number) + 20} cy={(y as number) + 60} rx="20" ry="8" fill={`${color as string}22`} stroke={color as string} strokeWidth="1"/>
        <text x={(x as number) + 20} y={(y as number) + 38} textAnchor="middle" fontSize="9" fill={color as string} fontFamily="-apple-system,sans-serif">{name as string}</text>
        <text x={(x as number) + 20} y={(y as number) + 90} textAnchor="middle" fontSize="9" fill="#86868B" fontFamily="-apple-system,sans-serif">{sub as string}</text>
      </g>
    ))}
  </svg>
)

const RTLVisual: React.FC = () => (
  <svg width="100%" height="220" viewBox="0 0 320 220" fill="none" aria-hidden="true">
    <rect x="10" y="20" width="300" height="80" rx="12" fill="#1A1A1A" stroke="#424245" strokeWidth="1"/>
    <text x="290" y="55" textAnchor="end" fontSize="22" fill="#F5F5F7" fontFamily="'SF Arabic',sans-serif">مرحباً، حازم</text>
    <text x="290" y="82" textAnchor="end" fontSize="11" fill="#86868B" fontFamily="'SF Arabic',sans-serif">مهندس iOS مستقل</text>
    <rect x="10" y="120" width="300" height="80" rx="12" fill="#F5F5F7" stroke="#D2D2D7" strokeWidth="1"/>
    <text x="30" y="155" textAnchor="start" fontSize="22" fill="#1D1D1F" fontFamily="-apple-system,sans-serif">Hi, Hazem</text>
    <text x="30" y="182" textAnchor="start" fontSize="11" fill="#6E6E73" fontFamily="-apple-system,sans-serif">Freelance iOS Engineer</text>
  </svg>
)

const TABS: Tab[] = [
  { id: 'arch', labelKey: 'closer.tab.arch', descKey: 'closer.arch.desc', Visual: ArchVisual },
  { id: 'testing', labelKey: 'closer.tab.testing', descKey: 'closer.testing.desc', Visual: TestingVisual },
  { id: 'net', labelKey: 'closer.tab.net', descKey: 'closer.net.desc', Visual: NetworkVisual },
  { id: 'data', labelKey: 'closer.tab.data', descKey: 'closer.data.desc', Visual: DataVisual },
  { id: 'rtl', labelKey: 'closer.tab.rtl', descKey: 'closer.rtl.desc', Visual: RTLVisual },
]

export function CloserLook() {
  const [active, setActive] = useState(0)
  const { t } = useI18n()
  const ActiveVisual = TABS[active].Visual

  return (
    <section className="bg-black section-y" aria-labelledby="closer-heading">
      <div className="container-apple">
        <Reveal>
          <h2 id="closer-heading" className="display text-[#F5F5F7] mb-14 whitespace-pre-line">
            {t('closer.headline')}
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-[240px_1fr] gap-6">
          {/* Tab list */}
          <nav
            aria-label="How I work"
            role="tablist"
            className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
            style={{ scrollbarWidth: 'none' }}
          >
            {TABS.map((tab, i) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={cn(
                  'shrink-0 lg:shrink text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 whitespace-nowrap',
                  active === i
                    ? 'bg-[#1D1D1F] text-white'
                    : 'text-[#86868B] hover:text-[#F5F5F7]'
                )}
              >
                {t(tab.labelKey)}
              </button>
            ))}
          </nav>

          {/* Content pane */}
          <div
            className="bg-[#111111] rounded-[22px] overflow-hidden relative"
            style={{ minHeight: '400px' }}
            role="tabpanel"
            aria-label={t(TABS[active].labelKey)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="p-8 flex flex-col h-full"
              >
                {/* Visual */}
                <div className="flex-1 flex items-center justify-center mb-6">
                  <ActiveVisual />
                </div>

                {/* Description */}
                <p className="text-[#86868B] text-sm leading-relaxed border-t border-[#2A2A2A] pt-5">
                  {t(TABS[active].descKey)}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
