import { ReactNode } from 'react'

type SectionProps = {
  id?: string
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export function Section({
  id,
  title,
  subtitle,
  children,
  className = '',
}: SectionProps) {
  const headingId = id ? `${id}-heading` : 'section-title'
  return (
    <section
      id={id}
      className={`py-16 sm:py-20 lg:py-24 ${className}`}
      aria-labelledby={title ? headingId : undefined}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="mb-10 sm:mb-12">
            {title && (
              <h2
                id={headingId}
                className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-2 text-gray-400">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
