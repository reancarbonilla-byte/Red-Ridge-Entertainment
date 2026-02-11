import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { ExpertiseGrid } from '@/components/ExpertiseGrid'

export const metadata: Metadata = {
  title: 'Expertise',
  description:
    'Red Ridge Entertainment expertise: Music, Motion Picture, Content Delivery Networks, Publications, Live Events, Talent, Creative Technology, and History.',
}

export default function ExpertiseLandingPage() {
  return (
    <>
      <Hero
        title="Our Expertise"
        tagline="Music, motion picture, content delivery, publications, live events, talent, creative technology, and history."
        compact
      />
      <Section
        title="Explore by area"
        subtitle="Select an area to learn more about our services and approach."
        className="bg-ridge-900"
      >
        <ExpertiseGrid />
      </Section>
    </>
  )
}
