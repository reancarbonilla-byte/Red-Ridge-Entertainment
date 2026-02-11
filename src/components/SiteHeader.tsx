'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/expertise', label: 'Expertise' },
  { href: '/production', label: 'Production' },
  { href: '/inquiries', label: 'Inquiries' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-50 border-b border-ridge-600 bg-ridge-900/95 backdrop-blur supports-[backdrop-filter]:bg-ridge-900/80"
      role="banner"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-block text-xl font-semibold tracking-tight text-white transition-transform duration-200 hover:scale-[1.02] hover:text-copper-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ridge-900"
          aria-label="Red Ridge Entertainment – Home"
        >
          Red Ridge Entertainment
        </Link>

        <nav
          className="hidden md:flex md:items-center md:gap-1"
          aria-label="Main navigation"
        >
          {navLinks.map(({ href, label }) => {
            const isActive =
              href === '/'
                ? pathname === '/'
                : pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={`group relative px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ridge-900 ${
                  isActive
                    ? 'text-copper-400'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {label}
                <span
                  className={`absolute bottom-0 left-3 right-3 h-0.5 origin-left rounded-full bg-copper-500 transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                  aria-hidden
                />
              </Link>
            )
          })}
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-300 hover:bg-ridge-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="sr-only">
            {mobileOpen ? 'Close menu' : 'Open menu'}
          </span>
          {mobileOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`md:hidden ${mobileOpen ? 'block' : 'hidden'} border-t border-ridge-600 bg-ridge-800`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="space-y-1 px-4 py-4">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-md px-3 py-2 text-base font-medium ${
                pathname === href || (href !== '/' && pathname.startsWith(href))
                  ? 'bg-ridge-600 text-copper-400'
                  : 'text-gray-300 hover:bg-ridge-600 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  )
}
