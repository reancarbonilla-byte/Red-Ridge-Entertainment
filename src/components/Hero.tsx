import Link from 'next/link'

type HeroProps = {
  title: string
  tagline?: string
  /** Optional CTA buttons: label + href */
  ctas?: { label: string; href: string }[]
  /** Optional className for the outer section (e.g. for background) */
  className?: string
  /** If true, use smaller padding for interior pages */
  compact?: boolean
}

export function Hero({
  title,
  tagline,
  ctas,
  className = '',
  compact = false,
}: HeroProps) {
  return (
    <section
      className={`relative overflow-hidden bg-ridge-800 ${compact ? 'py-16 sm:py-20' : 'py-20 sm:py-28 lg:py-32'} ${className}`}
      aria-labelledby="hero-title"
    >
      {/* Gradient overlay for readability */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-ridge-900/60 via-transparent to-ridge-900/40 pointer-events-none"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1
            id="hero-title"
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl opacity-0 animate-fade-in-up [animation-fill-mode:forwards]"
          >
            {title}
          </h1>
          <div className="mt-4 h-0.5 w-16 bg-copper-500 opacity-0 animate-fade-in [animation-delay:0.15s] [animation-fill-mode:forwards]" aria-hidden />
          {tagline && (
            <p className="mt-4 text-lg text-gray-300 sm:text-xl">
              {tagline}
            </p>
          )}
          {ctas && ctas.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-4">
              {ctas.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="inline-flex items-center justify-center rounded-md bg-copper-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-copper-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ridge-900"
                >
                  {label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
