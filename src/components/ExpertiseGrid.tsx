import Link from 'next/link'
import { getAllExpertise } from '@/lib/expertise'

export function ExpertiseGrid() {
  const items = getAllExpertise()

  return (
    <ul
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      role="list"
      aria-label="Expertise areas"
    >
      {items.map((item, i) => (
        <li key={item.slug} className="opacity-0 animate-fade-in-up" style={{ animationDelay: `${i * 0.06}s`, animationFillMode: 'forwards' }}>
          <Link
            href={`/expertise/${item.slug}`}
            className="group block rounded-xl border border-ridge-600 bg-ridge-800/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-copper-600/50 hover:bg-ridge-700/90 hover:shadow-glow-copper-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ridge-900"
          >
            <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-copper-400">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-gray-400 line-clamp-2">
              {item.tagline}
            </p>
            <span
              className="mt-3 inline-flex items-center text-sm font-medium text-copper-400 group-hover:text-copper-300"
              aria-hidden
            >
              Learn more
              <svg
                className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
