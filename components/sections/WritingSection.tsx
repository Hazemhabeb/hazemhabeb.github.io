'use client'

import { Reveal } from '@/components/ui/Reveal'
import { useI18n } from '@/lib/i18n'
import { ExternalLink } from 'lucide-react'

const ARTICLES = [
  {
    title: 'Reactive MVVM with Combine & Dependency Injection in SwiftUI',
    url: 'https://medium.com/@hazemhabeb94/reactive-mvvm-with-combine-dependency-injection-in-swiftui-4213b13cce2d',
  },
  {
    title: 'MVVM + Coordinator: The Secret to Clean Navigation',
    url: 'https://medium.com/p/49b28307611f',
  },
  {
    title: 'How to Use MVVM Like a Pro in iOS (Part 1)',
    url: 'https://medium.com/p/2eb1ac60131d',
  },
  {
    title: 'GraphQL vs REST: A Real Talk for iOS Developers',
    url: 'https://medium.com/@hazemhabeb94/graphql-vs-rest-a-real-talk-for-ios-developers-b3be5e364014',
  },
]

export function WritingSection() {
  const { t } = useI18n()

  return (
    <section id="writing" className="bg-black section-y" aria-labelledby="writing-heading">
      <div className="container-apple">
        <Reveal>
          <h2 id="writing-heading" className="display text-[#F5F5F7] mb-16">
            {t('writing.headline')}
          </h2>
        </Reveal>

        <ul className="space-y-0">
          {ARTICLES.map((article, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <li className="border-b border-[#424245] last:border-0">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-6 py-6"
                  aria-label={`Read: ${article.title}`}
                >
                  <h3 className="text-base font-medium text-[#86868B] group-hover:text-[#F5F5F7] transition-colors duration-200 leading-snug link-underline">
                    {article.title}
                  </h3>
                  <ExternalLink
                    size={15}
                    className="shrink-0 mt-0.5 text-[#424245] group-hover:text-[#86868B] transition-colors duration-200"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.2}>
          <div className="mt-8">
            <a
              href="https://medium.com/@hazemhabeb94"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#2997FF] link-underline"
            >
              {t('writing.read')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
