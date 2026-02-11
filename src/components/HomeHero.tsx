/**
 * Home page hero matching PDF: split "From the Studio" | "to the Arena" with staggered reveal
 */
export function HomeHero() {
  return (
    <section
      className="relative overflow-hidden bg-ridge-900 py-20 sm:py-28 lg:py-36"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-ridge-800/40 via-transparent to-ridge-900 pointer-events-none" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(184,115,51,0.08),transparent)] pointer-events-none" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1
          id="hero-heading"
          className="grid grid-cols-1 gap-0 text-4xl font-bold tracking-tight text-white sm:grid-cols-2 sm:gap-x-12 sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          <span className="block opacity-0 animate-fade-in-up stagger-1">
            <span className="block text-gray-400">From the</span>
            <span className="mt-1 block text-white transition-colors duration-300 hover:text-copper-400">Studio</span>
          </span>
          <span className="mt-6 block opacity-0 animate-fade-in-up stagger-2 sm:mt-0">
            <span className="block text-gray-400">to the</span>
            <span className="mt-1 block text-copper-400 transition-colors duration-300 hover:text-copper-300">Arena</span>
          </span>
        </h1>
      </div>
    </section>
  )
}
