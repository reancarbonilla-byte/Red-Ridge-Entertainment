'use client'

import { useState, FormEvent } from 'react'
import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'

const PROJECT_TYPES = [
  'Music',
  'Motion Picture',
  'Content Delivery',
  'Publications',
  'Live Events',
  'Talent',
  'Creative Technology',
  'History',
  'Other',
]

const BUDGET_RANGES = [
  'Under $10k',
  '$10k – $50k',
  '$50k – $100k',
  '$100k – $250k',
  '$250k – $500k',
  '$500k+',
  'Prefer not to say',
]

export function InquiriesForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrors({})

    const form = e.currentTarget
    const formData = new FormData(form)
    const name = (formData.get('name') as string)?.trim()
    const email = (formData.get('email') as string)?.trim()
    const message = (formData.get('message') as string)?.trim()

    const nextErrors: Record<string, string> = {}
    if (!name) nextErrors.name = 'Name is required.'
    if (!email) nextErrors.email = 'Email is required.'
    if (!message) nextErrors.message = 'Message is required.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setStatus('submitting')
    try {
      await new Promise((r) => setTimeout(r, 800))
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <Hero
        title="Inquiries"
        tagline="We would like to hear from you."
        compact
      />
      <Section className="bg-ridge-900">
        <div className="mx-auto max-w-2xl">
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
            noValidate
            aria-label="Contact form"
          >
            <div>
              <label
                htmlFor="inquiries-name"
                className="block text-sm font-medium text-gray-300"
              >
                Name <span className="text-copper-500" aria-hidden>*</span>
              </label>
              <input
                id="inquiries-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className="mt-2 block w-full rounded-md border border-ridge-600 bg-ridge-800 px-4 py-2.5 text-white placeholder-gray-500 transition-colors focus:border-copper-500 focus:ring-1 focus:ring-copper-500 focus:outline-none"
                placeholder="Your name"
              />
              {errors.name && (
                <p id="name-error" className="mt-1 text-sm text-red-400" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="inquiries-email"
                className="block text-sm font-medium text-gray-300"
              >
                Email <span className="text-copper-500" aria-hidden>*</span>
              </label>
              <input
                id="inquiries-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className="mt-2 block w-full rounded-md border border-ridge-600 bg-ridge-800 px-4 py-2.5 text-white placeholder-gray-500 transition-colors focus:border-copper-500 focus:ring-1 focus:ring-copper-500 focus:outline-none"
                placeholder="you@example.com"
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-sm text-red-400" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="inquiries-organization"
                className="block text-sm font-medium text-gray-300"
              >
                Organization
              </label>
              <input
                id="inquiries-organization"
                name="organization"
                type="text"
                autoComplete="organization"
                className="mt-2 block w-full rounded-md border border-ridge-600 bg-ridge-800 px-4 py-2.5 text-white placeholder-gray-500 transition-colors focus:border-copper-500 focus:ring-1 focus:ring-copper-500 focus:outline-none"
                placeholder="Company or organization"
              />
            </div>

            <div>
              <label
                htmlFor="inquiries-project-type"
                className="block text-sm font-medium text-gray-300"
              >
                Project Type
              </label>
              <select
                id="inquiries-project-type"
                name="projectType"
                aria-label="Project type"
                className="mt-2 block w-full rounded-md border border-ridge-600 bg-ridge-800 px-4 py-2.5 text-white transition-colors focus:border-copper-500 focus:ring-1 focus:ring-copper-500 focus:outline-none"
              >
                <option value="">Select...</option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="inquiries-budget"
                className="block text-sm font-medium text-gray-300"
              >
                Budget Range
              </label>
              <select
                id="inquiries-budget"
                name="budgetRange"
                aria-label="Budget range"
                className="mt-2 block w-full rounded-md border border-ridge-600 bg-ridge-800 px-4 py-2.5 text-white transition-colors focus:border-copper-500 focus:ring-1 focus:ring-copper-500 focus:outline-none"
              >
                <option value="">Select...</option>
                {BUDGET_RANGES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="inquiries-timeline"
                className="block text-sm font-medium text-gray-300"
              >
                Timeline
              </label>
              <input
                id="inquiries-timeline"
                name="timeline"
                type="text"
                className="mt-2 block w-full rounded-md border border-ridge-600 bg-ridge-800 px-4 py-2.5 text-white placeholder-gray-500 transition-colors focus:border-copper-500 focus:ring-1 focus:ring-copper-500 focus:outline-none"
                placeholder="e.g. Q2 2025, Flexible"
              />
            </div>

            <div>
              <label
                htmlFor="inquiries-message"
                className="block text-sm font-medium text-gray-300"
              >
                Message <span className="text-copper-500" aria-hidden>*</span>
              </label>
              <textarea
                id="inquiries-message"
                name="message"
                rows={5}
                required
                aria-required="true"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className="mt-2 block w-full rounded-md border border-ridge-600 bg-ridge-800 px-4 py-2.5 text-white placeholder-gray-500 transition-colors focus:border-copper-500 focus:ring-1 focus:ring-copper-500 focus:outline-none"
                placeholder="Tell us about your project..."
              />
              {errors.message && (
                <p id="message-error" className="mt-1 text-sm text-red-400" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            {status === 'success' && (
              <div
                className="rounded-md border border-green-800 bg-green-900/30 px-4 py-3 text-green-300"
                role="status"
                aria-live="polite"
              >
                Thank you. Your message has been received. We will get back to you soon.
              </div>
            )}
            {status === 'error' && (
              <div
                className="rounded-md border border-red-800 bg-red-900/30 px-4 py-3 text-red-300"
                role="alert"
              >
                Something went wrong. Please try again or email us directly.
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full rounded-md bg-copper-600 px-4 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-copper-500 hover:shadow-glow-copper-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ridge-900 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none disabled:hover:shadow-none"
              >
                {status === 'submitting' ? 'Sending...' : 'Send message'}
              </button>
            </div>
          </form>
        </div>
      </Section>
    </>
  )
}
