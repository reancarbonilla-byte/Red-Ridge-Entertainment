import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  getExpertiseBySlug,
  EXPERTISE_SLUGS,
} from '@/lib/expertise'
import { Section } from '@/components/Section'
import { AnimateInView } from '@/components/AnimateInView'
import { CTAButton } from '@/components/CTAButton'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return EXPERTISE_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = getExpertiseBySlug(slug)
  if (!item) return { title: 'Expertise' }
  return {
    title: item.title,
    description: item.tagline + ' ' + (item.intro[0] ?? '').slice(0, 120),
  }
}

export default async function ExpertiseSlugPage({ params }: Props) {
  const { slug } = await params
  const item = getExpertiseBySlug(slug)
  if (!item) notFound()

  const hasServices = item.services.length > 0
  const hasDescriptionsOnly = hasServices && item.services.every((s) => s.items.length === 0)

  return (
    <>
      {/* Creative hero: full-bleed title + tagline */}
      <section
        className="relative overflow-hidden border-b border-ridge-600 bg-ridge-800 py-20 sm:py-28"
        aria-labelledby="expertise-title"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-copper-900/10 via-transparent to-ridge-900/50 pointer-events-none" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p id="expertise-title" className="opacity-0 animate-fade-in text-sm font-medium uppercase tracking-[0.2em] text-copper-500 [animation-fill-mode:forwards]">
            Expertise
          </p>
          <h1 className="mt-3 opacity-0 animate-fade-in-up text-4xl font-bold tracking-tight text-white [animation-delay:0.1s] [animation-fill-mode:forwards] sm:text-5xl lg:text-6xl xl:text-7xl">
            {item.title}
          </h1>
          <div className="mt-4 h-1 w-24 rounded-full bg-copper-500 opacity-0 animate-fade-in [animation-delay:0.2s] [animation-fill-mode:forwards]" aria-hidden />
          {item.tagline && (
            <p className="mt-6 max-w-2xl opacity-0 animate-fade-in-up text-lg text-gray-400 [animation-delay:0.35s] [animation-fill-mode:forwards] sm:text-xl">
              {item.tagline}
            </p>
          )}
        </div>
      </section>

      {/* Intro: left-aligned with optional pull quote */}
      <Section className="bg-ridge-900">
        <AnimateInView>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              {item.intro.map((paragraph, i) => (
                <p
                  key={i}
                  className={`text-lg text-gray-300 leading-relaxed ${i > 0 ? 'mt-4' : ''}`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <aside className="flex flex-col justify-center lg:col-span-5">
              <blockquote className="border-l-4 border-copper-500 pl-6 text-xl italic text-gray-400 transition-colors hover:border-copper-400">
                {item.tagline}
              </blockquote>
            </aside>
          </div>
        </AnimateInView>
      </Section>

      {hasServices && (
        <Section
          id="services"
          title="Services"
          subtitle="What we offer in this area."
          className="border-t border-ridge-600 bg-ridge-800/50"
        >
          <AnimateInView delay={100}>
            {hasDescriptionsOnly ? (
              <div className="grid gap-8 sm:grid-cols-2">
                {item.services.map((group, idx) => (
                  <div
                    key={idx}
                    className="group relative rounded-xl border border-ridge-600 bg-ridge-800/90 p-6 pl-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-copper-600/40 hover:shadow-glow-copper-sm"
                  >
                    <div className="absolute left-0 top-0 h-full w-1 rounded-l-xl bg-copper-600 transition-all duration-300 group-hover:w-1.5 group-hover:bg-copper-500" aria-hidden />
                    <h3 className="text-lg font-semibold text-white">
                      {group.title}
                    </h3>
                    <p className="mt-3 text-gray-400 leading-relaxed">
                      {group.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                {item.services.map((group, idx) => (
                  <div
                    key={idx}
                    className="group rounded-xl border border-ridge-600 bg-ridge-800/90 p-6 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-copper-600/40 hover:shadow-glow-copper-sm"
                  >
                    <h3 className="text-lg font-semibold text-white">
                      {group.title}
                    </h3>
                    {group.description && (
                      <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                        {group.description}
                      </p>
                    )}
                    {group.items.length > 0 && (
                      <ul className="mt-4 space-y-2" role="list">
                        {group.items.map((service, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 text-sm text-gray-400"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper-500"
                              aria-hidden
                            />
                            {service}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </AnimateInView>
        </Section>
      )}

      {/* CTA: full-bleed strip */}
      <section className="bg-ridge-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <AnimateInView delay={150}>
            <div className="group relative overflow-hidden rounded-2xl border border-ridge-600 bg-gradient-to-br from-ridge-800 to-ridge-700 p-8 ring-1 ring-copper-500/20 transition-all duration-300 hover:ring-copper-500/30 sm:p-12">
              <div className="absolute right-0 top-0 h-32 w-32 bg-copper-500/10 rounded-bl-full transition-transform duration-500 group-hover:scale-150" aria-hidden />
              <div className="relative max-w-2xl">
                <p className="text-lg text-gray-300 leading-relaxed">
                  {item.closing}
                </p>
                <CTAButton href="/inquiries" className="mt-6">
                  Get in touch
                </CTAButton>
              </div>
            </div>
          </AnimateInView>
        </div>
      </section>
    </>
  )
}
