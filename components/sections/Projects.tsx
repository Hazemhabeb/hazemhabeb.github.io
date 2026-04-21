'use client'

import NextImage from 'next/image'
import { ExternalLink } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Badge } from '@/components/ui/Badge'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

interface Project {
  id: string
  nameEn: string
  nameAr: string
  descEn: string
  descAr: string
  tags: string[]
  url: string
  award?: true
  iconColor: [string, string]
  letter: string
  // TODO: when ffmpeg is available, replace gif with mp4/webm + poster jpg
  image?: string
}

const PROJECTS: Project[] = [
  {
    id: 'crunchr',
    nameEn: 'Crunchr — Receipt Scanner',
    nameAr: 'Crunchr — ماسح الإيصالات',
    descEn: 'Offline-first OCR receipt scanner built for privacy-conscious users. Realtime sync and smart spending reports.',
    descAr: 'ماسح إيصالات يعمل بدون اتصال مبني للمستخدمين المهتمين بخصوصيتهم، مع مزامنة فورية وتقارير إنفاق ذكية.',
    tags: ['SwiftUI', 'GraphQL', 'Firebase', 'MVVM', 'Sentry'],
    url: 'https://apps.apple.com/eg/app/crunchr-receipt-scanner/id1371850822',
    award: true,
    iconColor: ['#0A84FF', '#0066CC'],
    letter: 'C',
    image: '/images/projects/crunchrApp.gif',
  },
  {
    id: 'manwalk',
    nameEn: 'The Man Walk',
    nameAr: 'The Man Walk',
    descEn: 'Community wellness app organizing inclusive group walks for men, with background location and meetup coordination.',
    descAr: 'تطبيق صحة مجتمعي ينظم مشيات جماعية شاملة للرجال مع تتبع الموقع في الخلفية وتنسيق اللقاءات.',
    tags: ['SwiftUI', 'Firebase', 'MVVM', 'CoreLocation'],
    url: 'https://apps.apple.com/au/app/the-man-walk/id6478720710',
    iconColor: ['#30D158', '#25A244'],
    letter: 'M',
    image: '/images/projects/themanwalk.png',
  },
  {
    id: 'pharmacademy',
    nameEn: 'PharmAcademy',
    nameAr: 'PharmAcademy',
    descEn: "Egypt's leading pharmacy education app — lectures, quizzes, and flashcards in a calm learning environment.",
    descAr: 'أبرز تطبيق تعليمي للصيادلة في مصر — محاضرات وأسئلة وبطاقات تعليمية في بيئة تعلم هادئة.',
    tags: ['Swift', 'UIKit', 'Firebase'],
    url: 'https://apps.apple.com/eg/app/pharmacademy/id1584663316',
    iconColor: ['#FF9F0A', '#E8860A'],
    letter: 'P',
    image: '/images/projects/pharmaApp.png',
  },
  {
    id: 'fleetwise',
    nameEn: 'FleetWise',
    nameAr: 'FleetWise',
    descEn: 'Fleet management with real-time tracking, route optimization, and maintenance scheduling.',
    descAr: 'إدارة أسطول مع تتبع فوري وتحسين مسارات وجدولة الصيانة.',
    tags: ['Swift', 'Firebase', 'MapKit'],
    url: 'https://apps.apple.com/eg/app/fleetwise/id1589800910',
    iconColor: ['#5AC8FA', '#32ADE6'],
    letter: 'F',
    image: '/images/projects/fleetwise.png',
  },
  {
    id: 'druggps',
    nameEn: 'drugGPS',
    nameAr: 'drugGPS',
    descEn: 'Medication tracker with BLE device syncing, secure offline storage, dose alerts, and real-time health metrics.',
    descAr: 'متتبع أدوية مع مزامنة أجهزة BLE وتخزين آمن بدون اتصال وتذكيرات جرعات ومقاييس صحية فورية.',
    tags: ['SwiftUI', 'BLE', 'Realm', 'MVVM', 'Keychain'],
    // TODO: verify correct App Store ID for drugGPS — id6467857173 belongs to Link/Earthlink
    url: 'https://apps.apple.com/eg/app/id6467857173',
    iconColor: ['#BF5AF2', '#9B44D6'],
    letter: 'D',
  },
  {
    id: 'link',
    nameEn: 'Link — Earthlink Official',
    nameAr: 'Link — التطبيق الرسمي لـ Earthlink',
    descEn: "ISP account management for Iraq's largest internet provider. Full Obj-C → Swift + SwiftUI migration, CI & TDD.",
    descAr: 'إدارة حساب الإنترنت لأكبر مزود خدمة في العراق. ترحيل كامل من Obj-C إلى Swift + SwiftUI مع CI وTDD.',
    tags: ['Swift', 'SwiftUI', 'Socket.IO', 'Firebase'],
    // TODO: verify correct App Store ID for Link — confirmed id6467857173 from CV, but double-check storefront
    url: 'https://apps.apple.com/eg/app/id6467857173',
    iconColor: ['#FF453A', '#E0342F'],
    letter: 'L',
    image: '/images/projects/link.png',
  },
]

function AppIcon({
  letter,
  color,
}: {
  letter: string
  color: [string, string]
}) {
  return (
    <div
      className="w-[80px] h-[80px] rounded-[18px] flex items-center justify-center text-white text-3xl font-semibold select-none shrink-0"
      style={{
        background: `linear-gradient(135deg, ${color[0]}, ${color[1]})`,
      }}
      aria-hidden="true"
    >
      {letter}
    </div>
  )
}

export function Projects() {
  const { t, lang } = useI18n()

  return (
    <section id="projects" className="bg-[#FBFBFD] section-y border-t border-[#D2D2D7]" aria-labelledby="projects-heading">
      <div className="container-apple">
        <Reveal>
          <h2 id="projects-heading" className="display text-[#1D1D1F] mb-16 whitespace-pre-line">
            {t('projects.headline')}
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.05}>
              <article
                className="card-light flex flex-col h-full group"
                aria-label={lang === 'ar' ? project.nameAr : project.nameEn}
              >
                {/* Media area — GIF shown desktop-only; static images shown on all sizes */}
                {project.image && (() => {
                  const isGif = project.image!.endsWith('.gif')
                  return (
                    <div
                      className={cn(
                        'relative overflow-hidden rounded-[12px] mb-5',
                        isGif ? 'hidden md:block' : 'block'
                      )}
                      style={{ height: '220px' }}
                    >
                      {isGif ? (
                        <img
                          src={project.image}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="w-full h-full object-cover pointer-events-none"
                        />
                      ) : (
                        <NextImage
                          src={project.image!}
                          alt=""
                          aria-hidden
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="object-cover pointer-events-none"
                          loading="lazy"
                        />
                      )}
                    </div>
                  )
                })()}

                {/* Icon + App Store link row — hidden when image replaces it */}
                <div className={cn(
                  'flex items-start justify-between mb-5',
                  project.image && (project.image.endsWith('.gif') ? 'md:hidden' : 'hidden')
                )}>
                  <AppIcon letter={project.letter} color={project.iconColor} />
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${lang === 'ar' ? project.nameAr : project.nameEn} on App Store`}
                    className="flex items-center gap-1 text-xs font-medium text-[#0066CC] link-underline mt-1"
                  >
                    {t('projects.app_store')}
                    <ExternalLink size={11} strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>

                {/* App Store link shown when media replaces the icon row */}
                {project.image && (
                  <div className={cn(
                    'flex justify-end mb-3 -mt-2',
                    project.image.endsWith('.gif') ? 'hidden md:flex' : 'flex'
                  )}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${lang === 'ar' ? project.nameAr : project.nameEn} on App Store`}
                      className="flex items-center gap-1 text-xs font-medium text-[#0066CC] link-underline"
                    >
                      {t('projects.app_store')}
                      <ExternalLink size={11} strokeWidth={2} aria-hidden="true" />
                    </a>
                  </div>
                )}

                {/* Award badge */}
                {project.award && (
                  <div className="mb-3">
                    <Badge className="text-[#A05E00] bg-[#FFF3D4]">
                      {t('projects.award_badge')}
                    </Badge>
                  </div>
                )}

                {/* Name */}
                <h3 className="text-base font-semibold text-[#1D1D1F] mb-2 leading-snug">
                  {lang === 'ar' ? project.nameAr : project.nameEn}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#6E6E73] leading-relaxed flex-1 mb-5">
                  {lang === 'ar' ? project.descAr : project.descEn}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
