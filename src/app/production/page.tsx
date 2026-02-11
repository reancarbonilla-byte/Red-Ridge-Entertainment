import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { CTAButton } from '@/components/CTAButton'

export const metadata: Metadata = {
  title: 'Production',
  description:
    'Red Ridge Entertainment production capabilities and how we can support your project.',
}

export default function ProductionPage() {
  return (
    <>
      <Hero
        title="Production"
        tagline="Bringing projects to life."
        compact
      />
      <Section className="bg-ridge-900">
        <div className="max-w-3xl">
          <p className="text-lg text-gray-300 leading-relaxed">
            Red Ridge Entertainment supports production across our areas of
            expertise—music, motion picture, live events, and more. We focus on
            clear processes and strong partnerships.
          </p>
          <p className="mt-4 text-lg text-gray-300 leading-relaxed">
            To discuss a production opportunity, please get in touch via our
            inquiries page.
          </p>
        </div>
      </Section>
      <Section
        className="border-t border-ridge-600 bg-ridge-800/50"
        title="Start a conversation"
      >
        <p className="mb-6 max-w-2xl text-gray-400">
          Tell us about your project and we will respond as soon as we can.
        </p>
        <CTAButton href="/inquiries">Contact us</CTAButton>
      </Section>
    </>
  )
}
