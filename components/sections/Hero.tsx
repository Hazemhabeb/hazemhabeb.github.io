'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useI18n } from '@/lib/i18n'

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const { t } = useI18n()
  const imgRef = useRef<HTMLDivElement>(null)

  // Subtle parallax on hero image — 0.3 speed multiplier
  useEffect(() => {
    const el = imgRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: '-15%',
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative bg-black overflow-hidden"
      style={{ minHeight: '90vh' }}
      aria-label="Hero"
    >
      {/* Illustration area */}
      <div className="flex justify-center pt-20 pb-10 px-4">
        <div ref={imgRef} className="w-full max-w-[360px] sm:max-w-[420px]">
          <Image
            src="/images/hero.svg"
            alt="iPhone showing Crunchr — Best Mobile App, AU Web Awards 2023"
            width={480}
            height={580}
            priority
            className="w-full h-auto select-none"
          />
        </div>
      </div>

      {/* Text content */}
      <div className="container-apple text-center pb-24">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="display text-[#F5F5F7] mb-4"
        >
          {t('hero.headline')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="display-body text-[#86868B] max-w-xl mx-auto mb-10"
        >
          {t('hero.sub')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            onClick={scrollToProjects}
            className="btn btn-primary-dark"
            aria-label="See my work"
          >
            {t('hero.cta')}
          </button>
        </motion.div>
      </div>
    </section>
  )
}
