import Link from 'next/link'

export default function ExpertiseNotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-white sm:text-3xl">
        Expertise not found
      </h1>
      <p className="mt-2 text-gray-400">
        The expertise area you are looking for does not exist.
      </p>
      <Link
        href="/expertise"
        className="mt-6 inline-flex items-center rounded-md bg-copper-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-copper-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ridge-900"
      >
        View all expertise
      </Link>
    </section>
  )
}
