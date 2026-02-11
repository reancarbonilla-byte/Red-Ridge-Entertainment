import Link from 'next/link'
import { getAllExpertise } from '@/lib/expertise'

const stagger = ['stagger-1', 'stagger-2', 'stagger-3', 'stagger-4', 'stagger-5', 'stagger-6', 'stagger-7', 'stagger-8'] as const

/**
 * Home page expertise grid matching PDF: 4 columns, 2 rows, exact labels only.
 */
export function HomeExpertiseGrid() {
  const items = getAllExpertise()

  return (
    <ul
      className="grid grid-cols-2 gap-x-8 gap-y-10 sm:gap-x-12 md:grid-cols-4 md:gap-y-14"
      role="list"
      aria-label="Expertise areas"
    >
      {items.map((item, i) => (
        <li
          key={item.slug}
          className={`opacity-0 animate-fade-in-up ${stagger[i] ?? ''}`}
        >
          <Link
            href={`/expertise/${item.slug}`}
            className="group relative block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ridge-900"
          >
            <span className="relative inline-block text-lg font-medium text-gray-300 transition-all duration-300 group-hover:translate-y-[-2px] group-hover:text-copper-400 sm:text-xl md:text-2xl">
              {item.homeLabel}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-copper-500 transition-[width] duration-300 group-hover:w-full" aria-hidden />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
