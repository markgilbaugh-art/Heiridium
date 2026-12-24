import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/site/sections'
import { pageMetadata } from '@/lib/site'
import { Assessment } from './assessment'

export const metadata: Metadata = pageMetadata({
  title: 'Business Assessment | Heiridium',
  description: 'Use two questions to decide whether to start with team expectations, better tools and processes, or a joint review with Rob and Mark.',
  path: '/assessment',
})

export default function AssessmentPage() {
  return (
    <section className="bg-ink text-ivory">
      <Container className="grid items-start gap-10 py-12 md:py-20 lg:grid-cols-[5fr_6fr] lg:gap-16 lg:py-24">
        <div>
          <p className="eyebrow text-gold-soft">Business assessment</p>
          <h1 className="mt-5 text-5xl leading-none font-semibold md:text-7xl">
            People, process <em className="text-gold-soft">or both?</em>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            Think of the last time work stalled and you had to step in. Answer two questions about that moment to find a first step you can try today.
          </p>
          <p className="mt-5 text-sm text-ivory/80">No email required. Your answers stay on this page.</p>
        </div>
        <Assessment />
        <noscript>Enable JavaScript to use the assessment or <Link className="underline" href="/solutions">compare the advisory options</Link>.</noscript>
      </Container>
    </section>
  )
}
