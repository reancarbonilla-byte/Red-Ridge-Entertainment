import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { CTAButton } from '@/components/CTAButton'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Red Ridge Entertainment—where talent meets execution, from the studio to the arena.',
}

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About Red Ridge"
        tagline="Where talent meets execution."
        compact
      />
      <Section className="bg-ridge-900">
        <div className="max-w-3xl">
          <p className="text-lg text-gray-300 leading-relaxed">
            Red Ridge Entertainment is a full-service music, film, and live event
            company with nearly 30 years of experience supporting artists,
            creators, and organizations at every level. We work at the
            intersection of creativity, infrastructure, and strategy—helping
            ideas move from concept to audience.
          </p>
          <p className="mt-4 text-lg text-gray-300 leading-relaxed">
            We operate where talent meets execution.
          </p>
          <p className="mt-4 text-lg text-gray-300 leading-relaxed">
            To learn more about how we can support your project, reach out
            through our inquiries page.
          </p>
        </div>
      </Section>
      <Section
        className="border-t border-ridge-600 bg-ridge-800/50"
        title="Get in touch"
      >
        <p className="mb-6 max-w-2xl text-gray-400">
          Have a project or partnership in mind? We would like to hear from you.
        </p>
        <CTAButton href="/inquiries">Contact us</CTAButton>
      </Section>
    </>
  )
}
