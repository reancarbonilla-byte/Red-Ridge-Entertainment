import Link from 'next/link'

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/expertise', label: 'Expertise' },
  { href: '/production', label: 'Production' },
  { href: '/inquiries', label: 'Inquiries' },
]

export function SiteFooter() {
  return (
    <footer
      className="border-t border-ridge-600 bg-ridge-800"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <p className="text-sm text-gray-400">
              Red Ridge Entertainment operates where talent meets execution—from
              the studio to the arena. We bring together music, motion picture,
              content delivery, publications, live events, talent, creative
              technology, and history under one vision.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex text-sm text-gray-400 transition-colors hover:text-copper-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ridge-800"
                  >
                    <span className="relative">
                      {label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-copper-500 transition-[width] duration-300 group-hover:w-full" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-8 border-t border-ridge-600 pt-8">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Red Ridge Entertainment. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
