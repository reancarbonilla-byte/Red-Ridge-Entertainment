import Link from 'next/link'

type CTAButtonProps = {
  href: string
  children: React.ReactNode
  className?: string
}

export function CTAButton({ href, children, className = '' }: CTAButtonProps) {
  return (
    <Link
      href={href}
      className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-md bg-copper-600 px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-copper-500 hover:shadow-glow-copper-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ridge-900 active:scale-[0.98] ${className}`}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 group-hover:translate-x-full" aria-hidden />
      {children}
      <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </Link>
  )
}
