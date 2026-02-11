import { HomeHero } from '@/components/HomeHero'
import { HomeExpertiseGrid } from '@/components/HomeExpertiseGrid'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      {/* Intro + tagline + grid: match PDF order and layout */}
      <section className="border-t border-ridge-600 bg-ridge-900 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="opacity-0 animate-fade-in-up text-lg leading-relaxed text-gray-300 [animation-delay:0.2s] [animation-fill-mode:forwards]">
            Red Ridge Entertainment is a full-service music, film, and live
            event company with nearly 30 years of experience supporting
            artists, creators, and organizations at every level. We work at
            the intersection of creativity, infrastructure, and strategy—helping
            ideas move from concept to audience.
          </p>
          <p className="mt-8 opacity-0 animate-fade-in-up text-xl font-medium text-white [animation-delay:0.4s] [animation-fill-mode:forwards] sm:text-2xl">
            We operate where talent meets execution.
          </p>
        </div>
      </section>
      {/* 8 tiles: 4 columns, 2 rows — exact PDF layout */}
      <section className="border-t border-ridge-600 bg-ridge-800/50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <HomeExpertiseGrid />
        </div>
      </section>
    </>
  )
}
