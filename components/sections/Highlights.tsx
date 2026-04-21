'use client'

import { useCallback, useEffect, useState, useRef } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { motion, useInView } from 'framer-motion'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/ui/Reveal'

interface Highlight {
  id: string
  chipKey: string
  headlineKey: string
  subKey: string
  bg: string
  Illustration: React.FC<{ active: boolean }>
}

const AwardIllustration: React.FC<{ active: boolean }> = ({ active }) => (
  <svg width="200" height="200" viewBox="0 0 200 200" fill="none" aria-hidden="true">
    <circle cx="100" cy="80" r="55" stroke="#F5A623" strokeWidth="3" opacity={active ? 1 : 0.5} style={{ transition: 'opacity 0.6s' }}/>
    <path d="M75 135 L55 165 H145 L125 135" fill="#3A2A00" stroke="#F5A623" strokeWidth="2"/>
    <rect x="80" y="162" width="40" height="8" rx="4" fill="#F5A623" opacity="0.6"/>
    <text x="100" y="90" textAnchor="middle" fontSize="36" fill="#F5A623" fontWeight="700">🏆</text>
  </svg>
)

const CountriesIllustration: React.FC<{ active: boolean }> = ({ active }) => (
  <svg width="220" height="180" viewBox="0 0 220 180" fill="none" aria-hidden="true">
    <circle cx="110" cy="90" r="70" stroke="#86868B" strokeWidth="1.5" strokeDasharray="4 3"/>
    {[
      [110, 44, 'EG'],
      [148, 68, 'AU'],
      [132, 105, 'SA'],
      [88, 110, 'IQ'],
      [165, 100, 'AE'],
      [70, 52, 'DK'],
    ].map(([cx, cy, label], i) => (
      <g key={label as string}>
        <circle
          cx={cx as number}
          cy={cy as number}
          r="14"
          fill="#2997FF"
          opacity={active ? 0.9 : 0.4}
          style={{ transition: `opacity ${0.4 + i * 0.1}s` }}
        />
        <text
          x={cx as number}
          y={(cy as number) + 4}
          textAnchor="middle"
          fontSize="8"
          fill="white"
          fontWeight="600"
        >{label}</text>
      </g>
    ))}
  </svg>
)

const SwiftUIIllustration: React.FC<{ active: boolean }> = ({ active }) => (
  <svg width="200" height="180" viewBox="0 0 200 180" fill="none" aria-hidden="true">
    <path
      d="M160 40 C160 40 130 20 90 35 C60 48 40 75 50 105 C40 95 35 80 40 65 C25 85 30 115 55 130 C45 128 35 120 32 108 C35 135 60 155 90 153 C125 150 155 125 158 90 C162 72 155 55 145 45 C152 45 158 47 162 52 Z"
      fill="#F05138"
      opacity={active ? 0.85 : 0.4}
      style={{ transition: 'opacity 0.6s' }}
    />
    <rect x="60" y="100" width="80" height="12" rx="3" fill="#F5F5F7" opacity="0.15"/>
    <rect x="60" y="120" width="55" height="12" rx="3" fill="#F5F5F7" opacity="0.1"/>
  </svg>
)

const RTLIllustration: React.FC<{ active: boolean }> = ({ active }) => (
  <svg width="220" height="180" viewBox="0 0 220 180" fill="none" aria-hidden="true">
    <text x="110" y="80" textAnchor="middle" fontSize="38" fill="#F5F5F7" opacity={active ? 0.9 : 0.4} style={{ transition: 'opacity 0.6s' }} fontFamily="'SF Arabic', sans-serif">مرحباً</text>
    <text x="110" y="120" textAnchor="middle" fontSize="18" fill="#86868B" fontFamily="-apple-system, sans-serif">Hello</text>
    <path d="M40 145 L60 135 L60 142 L160 142 L160 135 L180 145 L160 155 L160 148 L60 148 L60 155 Z" fill="#2997FF" opacity="0.5"/>
  </svg>
)

const MigrationIllustration: React.FC<{ active: boolean }> = ({ active }) => (
  <svg width="220" height="160" viewBox="0 0 220 160" fill="none" aria-hidden="true">
    <rect x="10" y="55" width="70" height="50" rx="8" fill="#2A2A2A" stroke="#424245" strokeWidth="1.5"/>
    <text x="45" y="86" textAnchor="middle" fontSize="11" fill="#86868B">Obj-C</text>
    <rect x="140" y="55" width="70" height="50" rx="8" fill="#1A2A1A" stroke="#30D158" strokeWidth="1.5" opacity={active ? 1 : 0.5} style={{ transition: 'opacity 0.6s' }}/>
    <text x="175" y="86" textAnchor="middle" fontSize="11" fill="#30D158">Swift</text>
    <path d="M88 80 L132 80" stroke="#F5F5F7" strokeWidth="1.5"/>
    <path d="M122 73 L132 80 L122 87" stroke="#F5F5F7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const ArchIllustration: React.FC<{ active: boolean }> = ({ active }) => (
  <svg width="200" height="180" viewBox="0 0 200 180" fill="none" aria-hidden="true">
    {[
      [40, 20, 120, 'View'],
      [50, 60, 100, 'ViewModel'],
      [60, 100, 80, 'Model'],
    ].map(([x, y, w, label], i) => (
      <g key={label as string}>
        <rect
          x={x as number}
          y={y as number}
          width={w as number}
          height="32"
          rx="6"
          fill={i === 1 ? '#1D3A2A' : '#1A1A1A'}
          stroke={i === 1 ? '#30D158' : '#424245'}
          strokeWidth="1.5"
          opacity={active ? 1 : 0.5}
          style={{ transition: `opacity ${0.4 + i * 0.1}s` }}
        />
        <text x={(x as number) + (w as number) / 2} y={(y as number) + 21} textAnchor="middle" fontSize="11" fill={i === 1 ? '#30D158' : '#86868B'}>{label}</text>
      </g>
    ))}
    <path d="M100 52 L100 60" stroke="#424245" strokeWidth="1.5"/>
    <path d="M100 92 L100 100" stroke="#424245" strokeWidth="1.5"/>
  </svg>
)

const HIGHLIGHTS: Highlight[] = [
  { id: 'award', chipKey: 'h.award.chip', headlineKey: 'h.award.headline', subKey: 'h.award.sub', bg: '#1A1200', Illustration: AwardIllustration },
  { id: 'countries', chipKey: 'h.countries.chip', headlineKey: 'h.countries.headline', subKey: 'h.countries.sub', bg: '#001220', Illustration: CountriesIllustration },
  { id: 'swiftui', chipKey: 'h.swiftui.chip', headlineKey: 'h.swiftui.headline', subKey: 'h.swiftui.sub', bg: '#1A0A05', Illustration: SwiftUIIllustration },
  { id: 'rtl', chipKey: 'h.rtl.chip', headlineKey: 'h.rtl.headline', subKey: 'h.rtl.sub', bg: '#0A0D1A', Illustration: RTLIllustration },
  { id: 'migration', chipKey: 'h.migration.chip', headlineKey: 'h.migration.headline', subKey: 'h.migration.sub', bg: '#0A1A0A', Illustration: MigrationIllustration },
  { id: 'arch', chipKey: 'h.arch.chip', headlineKey: 'h.arch.headline', subKey: 'h.arch.sub', bg: '#0D1A0D', Illustration: ArchIllustration },
]

function HighlightCard({ highlight, index }: { highlight: Highlight; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { amount: 0.4 })
  const { t } = useI18n()
  const Illus = highlight.Illustration

  return (
    <div
      ref={ref}
      className="embla__slide flex-none rounded-[22px] overflow-hidden"
      style={{
        width: 'min(380px, 82vw)',
        marginRight: '16px',
        background: highlight.bg,
      }}
    >
      {/* Image area with Ken Burns */}
      <div className="relative flex items-center justify-center overflow-hidden" style={{ height: '280px' }}>
        <motion.div
          animate={{ scale: isInView ? 1.0 : 1.06 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center w-full h-full"
        >
          <Illus active={isInView} />
        </motion.div>
      </div>

      {/* Text */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-[#F5F5F7] mb-2 whitespace-pre-line leading-snug">
          {t(highlight.headlineKey)}
        </h3>
        <p className="text-sm text-[#86868B] leading-relaxed">
          {t(highlight.subKey)}
        </p>
      </div>
    </div>
  )
}

export function Highlights() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    dragFree: true,
    align: 'start',
    containScroll: 'trimSnaps',
  })

  const [activeIndex, setActiveIndex] = useState(0)
  const { t } = useI18n()

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setActiveIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', onSelect)
    return () => { emblaApi.off('select', onSelect) }
  }, [emblaApi, onSelect])

  return (
    <section id="highlights" className="bg-[#FBFBFD] section-y" aria-labelledby="highlights-heading">
      <Reveal className="container-apple mb-8">
        <h2 id="highlights-heading" className="display text-[#1D1D1F]">
          {t('highlights.heading')}
        </h2>
      </Reveal>

      {/* Chip nav */}
      <div className="container-apple mb-6">
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Highlight filters"
          style={{ scrollbarWidth: 'none' }}
        >
          {HIGHLIGHTS.map((h, i) => (
            <button
              key={h.id}
              role="tab"
              aria-selected={activeIndex === i}
              onClick={() => emblaApi?.scrollTo(i)}
              className={cn('chip chip-on-light shrink-0', activeIndex === i && 'chip-active')}
            >
              {t(h.chipKey)}
            </button>
          ))}
        </div>
      </div>

      {/* Embla gallery */}
      <div
        className="overflow-hidden cursor-grab active:cursor-grabbing"
        ref={emblaRef}
        aria-live="polite"
      >
        <div
          className="flex"
          style={{ paddingLeft: 'clamp(1.5rem, 5vw, 3rem)', paddingRight: 'clamp(1.5rem, 5vw, 3rem)' }}
        >
          {HIGHLIGHTS.map((h, i) => (
            <HighlightCard key={h.id} highlight={h} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
