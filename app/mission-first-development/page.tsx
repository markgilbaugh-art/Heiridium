import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BookUpdatesForm } from '@/components/forms/book-updates-form'
import { ButtonLink } from '@/components/site/button-link'
import { Container } from '@/components/site/sections'
import { featuredBooks } from '@/lib/content/featured-books'
import { pageMetadata } from '@/lib/site'

const book = featuredBooks.find((item) => item.slug === 'mission-first-development')!

export const metadata: Metadata = pageMetadata({
  title: 'Mission First Development by Mark Gilbaugh | Heiridium',
  description: 'Learn how to plan software with AI, rehearse the workflow and lead a team of AI agents. Try a mission briefing exercise and get book pre-order updates.',
  path: '/mission-first-development',
  image: book.cover,
})

const stages = [
  {
    title: 'Define the mission',
    text: 'Name the customer, the decision they need to make and the business result you expect. Check whether an existing tool or a simpler process can do the job.',
  },
  {
    title: 'Rehearse every screen',
    text: 'Sketch the entire workflow. Have AI interview you about each screen. Walk through missing information, mistakes and exceptions while changing the plan is still cheap.',
  },
  {
    title: 'Brief the crew',
    text: 'Map the data, permissions and tests each task needs. Give one engineer responsibility for the shared database. Put the tasks in dependency order so independent work can run in parallel.',
  },
  {
    title: 'Build and verify',
    text: 'Freeze the agreed scope. Each AI engineer builds, tests and repairs its own work. A separate reviewer checks sensitive changes before integration. Save new feature requests for the next round.',
  },
  {
    title: 'Review the outcome',
    text: 'Watch a customer use the finished workflow. Compare time to the first sale, cost and rework with your starting point. Use the results to plan the next change.',
  },
]

export default function MissionFirstPage() {
  return (
    <>
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-10 py-12 md:grid-cols-[3fr_2fr] md:py-20">
          <div>
            <Link href="/publishing" className="eyebrow text-gold-soft hover:underline">Heiridium Publishing</Link>
            <h1 className="mt-6 text-[clamp(2.25rem,7.5vw,6rem)] leading-none font-semibold">
              Mission First <em className="block text-gold-soft">Development</em>
            </h1>
            <p className="mt-6 max-w-xl font-serif text-2xl leading-tight md:text-4xl">{book.subtitle}</p>
            <p className="mt-5">By <Link href="/maverick-mark" className="font-semibold underline decoration-gold underline-offset-4">{book.author}</Link></p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <ButtonLink href="#updates" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">Get pre-order updates</ButtonLink>
              <a href="#brief" className="underline decoration-gold underline-offset-8">Try the mission brief ↓</a>
            </div>
          </div>
          <Image src={book.cover} alt="Mission First Development book cover showing a Black Hawk above a city and its blueprint"
            width={724} height={1086} priority sizes="(min-width: 768px) 35vw, 70vw"
            className="mx-auto h-auto w-[70%] max-w-sm shadow-2xl md:w-full" />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div>
            <p className="eyebrow text-[#79551b]">The method</p>
            <h2 className="mt-4 text-4xl leading-tight font-semibold md:text-5xl">Would you put the roof on stilts and pour the foundation underneath?</h2>
            <p className="mt-6 text-lg">A dashboard can look finished before anyone knows where its numbers come from. Mark draws on his experience in construction, Army aviation and software to show owners how to plan the whole job before the first line of code.</p>
          </div>
          <ol className="divide-y divide-gold/50 border-y border-gold/50">
            {stages.map((stage, index) => (
              <li key={stage.title} className="flex gap-5 py-6">
                <span aria-hidden="true" className="font-serif text-3xl text-[#79551b]">0{index + 1}</span>
                <div>
                  <h3 className="text-3xl font-semibold">{stage.title}</h3>
                  <p className="mt-2">{stage.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="brief" className="scroll-mt-20 bg-ink py-16 text-ivory">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow text-gold-soft">Your first mission brief</p>
            <h2 className="my-5 text-4xl font-semibold md:text-5xl">Let AI interview you.</h2>
            <p>Pick a task that costs you a sale when it takes too long. Give your AI assistant the prompt below using a fictional customer. Keep real customer details private.</p>
            <details className="mt-6 border-t border-gold/50 pt-4">
              <summary className="cursor-pointer font-semibold text-gold-soft">See an example from a contractor’s office</summary>
              <p className="mt-4">A homeowner wants a pool estimate. The office needs an address and a description of the job to schedule a visit. Can the survey wait until design begins? What should happen if the address is outside the service area?</p>
            </details>
          </div>
          <div className="border-l-2 border-gold pl-6 md:pl-9">
            <p className="eyebrow text-gold-soft">Copy this prompt</p>
            <blockquote className="mt-4 select-all font-serif text-2xl leading-snug">
              Interview me about one task in my business. Ask one question at a time. Start with who needs a result and how we’ll measure it. Walk me through each screen. Challenge every field that doesn’t change a decision. Ask what could go wrong and who can fix it. Then write a one-page mission brief with the workflow, exceptions and acceptance tests. Wait for my approval before writing code.
            </blockquote>
          </div>
        </Container>
      </section>

      <section id="updates" className="scroll-mt-20 bg-secondary py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <p className="eyebrow text-[#79551b]">Forthcoming book</p>
            <h2 className="my-4 text-4xl font-semibold">Hear when pre-orders open.</h2>
            <p>Sign up for news about {book.title}. This is an email notification only. No order will be placed.</p>
          </div>
          <BookUpdatesForm featured defaultBook={book.slug} tone="light" />
        </Container>
      </section>
      <Container className="flex flex-wrap items-center justify-between gap-6 py-10">
        <h2 className="text-3xl font-semibold">Want help planning your software?</h2>
        <ButtonLink variant="ink" href="/contact?focus=process">Talk with Mark →</ButtonLink>
      </Container>
    </>
  )
}
