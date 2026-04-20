'use client'

import { Reveal } from '@/components/ui/Reveal'
import { Badge } from '@/components/ui/Badge'
import { useI18n } from '@/lib/i18n'

const CATEGORIES = [
  { labelEn: 'Languages', labelAr: 'لغات البرمجة', items: ['Swift', 'Objective-C', 'Kotlin', 'Java'] },
  { labelEn: 'UI Frameworks', labelAr: 'أطر واجهة المستخدم', items: ['SwiftUI', 'UIKit', 'Combine'] },
  { labelEn: 'Architecture', labelAr: 'الهندسة المعمارية', items: ['MVVM', 'MVVM+Coordinator', 'VIPER', 'Clean Swift'] },
  { labelEn: 'Data & Networking', labelAr: 'البيانات والشبكات', items: ['GraphQL (Apollo)', 'REST', 'Firebase', 'Realm', 'CoreData'] },
  { labelEn: 'Dev Tools', labelAr: 'أدوات التطوير', items: ['Xcode', 'Fastlane', 'Jenkins', 'Git', 'TestFlight', 'Crashlytics'] },
  { labelEn: 'Testing', labelAr: 'الاختبار', items: ['XCTest', 'XCUITest', 'TDD'] },
  { labelEn: 'Apple Frameworks', labelAr: 'أطر Apple', items: ['BLE', 'AVFoundation', 'Keychain', 'CoreLocation', 'Push Notifications'] },
]

export function TechStackSection() {
  const { t, lang } = useI18n()

  return (
    <section id="tech" className="bg-[#FBFBFD] section-y border-t border-[#D2D2D7]" aria-labelledby="tech-heading">
      <div className="container-apple">
        <Reveal>
          <h2 id="tech-heading" className="display text-[#1D1D1F] mb-16">
            {t('tech.headline')}
          </h2>
        </Reveal>

        <div className="space-y-0">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.labelEn} delay={i * 0.05}>
              <div className="grid sm:grid-cols-[180px_1fr] gap-x-8 gap-y-3 py-5 border-b border-[#D2D2D7] last:border-0">
                <p className="text-sm font-medium text-[#1D1D1F] pt-0.5">
                  {lang === 'ar' ? cat.labelAr : cat.labelEn}
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  role="list"
                  aria-label={lang === 'ar' ? cat.labelAr : cat.labelEn}
                >
                  {cat.items.map((item) => (
                    <Badge key={item} role="listitem">{item}</Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
