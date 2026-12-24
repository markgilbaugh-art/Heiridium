import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BookUpdatesForm } from '@/components/forms/book-updates-form'
import { ButtonLink } from '@/components/site/button-link'
import { Container } from '@/components/site/sections'
import { featuredBooks } from '@/lib/content/featured-books'
import { pageMetadata } from '@/lib/site'

const book = featuredBooks.find((item) => item.slug === 'the-maverick-imperative')!

export const metadata: Metadata = pageMetadata({
  title: 'The Maverick Imperative by Mark Gilbaugh | Heiridium',
  description: 'Explore The Maverick Imperative by Mark Gilbaugh. Try a leadership exercise with a trusted wingman and sign up to hear when pre-orders open.',
  path: '/the-maverick-imperative',
  image: book.cover,
})

const stages = [
  {
    title: 'See the storm',
    text: 'Three customers call about late deliveries in one week. Before you call it a trend, ask the people closest to the work what changed.',
  },
  {
    title: 'Act with conviction',
    text: 'Decide what cannot wait. You can call the customers today while your team investigates why the delivery dates slipped.',
  },
  {
    title: 'Take people with you',
    text: 'Explain what you saw and what you plan to do. Give the person who disagrees with you room to finish their thought. They may know something you missed.',
  },
  {
    title: 'Keep the heart to serve',
    text: 'If you promised a deadline your crew could never meet, own it with the customer. Then give your team a say in the next promise.',
  },
]

export default function MaverickImperativePage() {
  return (
    <>
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-10 py-12 md:grid-cols-[3fr_2fr] md:py-20">
          <div>
            <Link href="/publishing" className="eyebrow text-gold-soft hover:underline">Heiridium Publishing</Link>
            <h1 className="mt-6 text-[clamp(2.25rem,7.5vw,6rem)] leading-none font-semibold">
              The Maverick <em className="block text-gold-soft">Imperative</em>
            </h1>
            <p className="mt-6 max-w-xl font-serif text-2xl leading-tight md:text-4xl">{book.subtitle}</p>
            <p className="mt-5">By <Link href="/maverick-mark" className="font-semibold underline decoration-gold underline-offset-4">{book.author}</Link></p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <ButtonLink href="#updates" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">Get pre-order updates</ButtonLink>
              <a href="#brief" className="underline decoration-gold underline-offset-8">Try the wingman exercise ↓</a>
            </div>
          </div>
          <Image src={book.cover} alt="The Maverick Imperative cover with two helicopters flying over mountains beneath storm clouds"
            width={724} height={1086} priority sizes="(min-width: 768px) 35vw, 70vw"
            className="mx-auto h-auto w-[70%] max-w-sm shadow-2xl md:w-full" />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div>
            <p className="eyebrow text-[#79551b]">A leadership dilemma</p>
            <h2 className="mt-4 text-4xl leading-tight font-semibold md:text-5xl">What if you see the storm before your team does?</h2>
            <p className="mt-6 text-lg">Mark Gilbaugh draws on his experience as an Army Black Hawk medevac instructor pilot and business owner to explore a question every decisive leader faces. How do you move quickly enough to help without leaving your people behind?</p>
            <p className="mt-4">Consider a missed delivery date. What would your team see you do next?</p>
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
            <p className="eyebrow text-gold-soft">Before your next hard call</p>
            <h2 className="my-5 text-4xl font-semibold md:text-5xl">Try the wingman exercise.</h2>
            <p>Choose someone who knows the work and will tell you when you’re wrong. Describe the decision you face. Before you share your preferred answer, ask them these three questions.</p>
            <details className="mt-6 border-t border-gold/50 pt-4">
              <summary className="cursor-pointer font-semibold text-gold-soft">What if your wingman disagrees?</summary>
              <p className="mt-4">Repeat their concern in your own words. Ask what evidence would change their mind, then tell them what would change yours. Once you decide, explain what you took from the conversation and when you’ll check the result together.</p>
            </details>
          </div>
          <div className="border-l-2 border-gold pl-6 md:pl-9">
            <blockquote className="font-serif text-3xl leading-tight italic text-gold-soft">“Be a Maverick, but never fly without a Wingman.”</blockquote>
            <ol className="mt-6 list-decimal space-y-3 pl-5 marker:text-gold-soft">
              <li>What can you see from your seat that I can’t see from mine?</li>
              <li>Who will carry the cost if I’m wrong?</li>
              <li>What’s the first sign we’ll need to change course?</li>
            </ol>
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
        <h2 className="text-3xl font-semibold">More from Mark Gilbaugh</h2>
        <ButtonLink variant="ink" href="/mission-first-development">Mission First Development →</ButtonLink>
      </Container>
    </>
  )
}
