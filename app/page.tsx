'use client'

import { SubNav } from '@/components/SubNav'
import { Hero } from '@/components/sections/Hero'
import { Highlights } from '@/components/sections/Highlights'
import { About } from '@/components/sections/About'
import { StatSection } from '@/components/sections/StatSection'
import { Projects } from '@/components/sections/Projects'
import { CloserLook } from '@/components/sections/CloserLook'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { TechStackSection } from '@/components/sections/TechStackSection'
import { WritingSection } from '@/components/sections/WritingSection'
import { Comparison } from '@/components/sections/Comparison'
import { ContactSection } from '@/components/sections/ContactSection'
import { Footer } from '@/components/Footer'

export default function Page() {
  return (
    <>
      <SubNav />
      <main id="main-content">
        <Hero />
        <Highlights />
        <About />
        <StatSection />
        <Projects />
        <CloserLook />
        <ExperienceSection />
        <TechStackSection />
        <WritingSection />
        <Comparison />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
