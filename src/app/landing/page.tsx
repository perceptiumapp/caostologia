'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import InterviewFormWizard from '@/components/landing/InterviewFormWizard'
import StickyMobileCTA from '@/components/landing/StickyMobileCTA'
import SectionDivider from '@/components/landing/SectionDivider'

// Dynamically import section components to handle cases where they may not exist yet
const VideoGateSection = dynamic(() => import('@/components/landing/VideoGateSection'), {
  ssr: false,
  loading: () => <div className="min-h-screen" />,
})
const HeroSection = dynamic(() => import('@/components/landing/HeroSection'), {
  ssr: false,
  loading: () => <div className="min-h-screen" />,
})
const IdentitySection = dynamic(() => import('@/components/landing/IdentitySection'), {
  ssr: false,
  loading: () => <div />,
})
const TheorySection = dynamic(() => import('@/components/landing/TheorySection'), {
  ssr: false,
  loading: () => <div />,
})
const DifferentiationSection = dynamic(
  () => import('@/components/landing/DifferentiationSection'),
  { ssr: false, loading: () => <div /> }
)
const EsferiumSection = dynamic(() => import('@/components/landing/EsferiumSection'), {
  ssr: false,
  loading: () => <div />,
})
const JourneySection = dynamic(() => import('@/components/landing/JourneySection'), {
  ssr: false,
  loading: () => <div />,
})
const ChildrenOfFireSection = dynamic(
  () => import('@/components/landing/ChildrenOfFireSection'),
  { ssr: false, loading: () => <div /> }
)
const FitSection = dynamic(() => import('@/components/landing/FitSection'), {
  ssr: false,
  loading: () => <div />,
})
const FaqSection = dynamic(() => import('@/components/landing/FaqSection'), {
  ssr: false,
  loading: () => <div />,
})
const FinalCtaSection = dynamic(() => import('@/components/landing/FinalCtaSection'), {
  ssr: false,
  loading: () => <div />,
})

export default function LandingPage() {
  const [isFormOpen, setIsFormOpen] = useState(false)

  useEffect(() => {
    const handler = () => setIsFormOpen(true)
    window.addEventListener('open-interview-form', handler)
    return () => window.removeEventListener('open-interview-form', handler)
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#050505' }}>
      <VideoGateSection />
      <SectionDivider />
      <div id="hero-section">
        <HeroSection />
      </div>
      <SectionDivider />
      <IdentitySection />
      <SectionDivider />
      <TheorySection />
      <SectionDivider />
      <DifferentiationSection />
      <SectionDivider />
      <EsferiumSection />
      <SectionDivider />
      <JourneySection />
      <SectionDivider />
      <ChildrenOfFireSection />
      <SectionDivider />
      <FitSection />
      <SectionDivider />
      <FaqSection />
      <SectionDivider />
      <FinalCtaSection />

      <InterviewFormWizard isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
      <StickyMobileCTA />

      {/* Simple landing footer */}
      <footer className="py-8 border-t border-gold-400/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gold-400/40 text-sm font-sans">
            &copy; 2026 CAOSTOLOGIA. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
