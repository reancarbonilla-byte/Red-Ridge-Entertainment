import type { Metadata } from 'next'
import { InquiriesForm } from './InquiriesForm'

export const metadata: Metadata = {
  title: 'Inquiries',
  description:
    'Contact Red Ridge Entertainment. Send us your project details and we will get back to you.',
}

export default function InquiriesPage() {
  return <InquiriesForm />
}
