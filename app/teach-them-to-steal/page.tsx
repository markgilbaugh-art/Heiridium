import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BookUpdatesForm } from '@/components/forms/book-updates-form'
import { ButtonLink } from '@/components/site/button-link'
import { Container } from '@/components/site/sections'
import { featuredBooks } from '@/lib/content/featured-books'
import { pageMetadata } from '@/lib/site'

const book = featuredBooks.find((item) => item.slug === 'rebel-rob-hr')!

export const metadata: Metadata = pageMetadata({
  title: 'Teach Them to Steal by Robert Bice | Heiridium',
  description: 'Robert Bice shows managers how to set clear expectations, build trust and teach the next generation to lead. Try a team exercise and get pre-order updates.',
  path: '/teach-them-to-steal',
  image: book.cover,
})

const stages = [
  {
    title: 'Say what counts',
    text: '“Be on time” can mean three different things to three people. Walk a new hire through the first five minutes of a shift, including when to clock in and who opens the register.',
  },
  {
    title: 'Explain the gray areas',
    text: 'Can a friend use your employee discount? Can anyone take home a damaged item? Show the team the actual policy and explain who can approve an exception.',
  },
  {
    title: 'Make it safe to ask',
    text: 'Give employees a private way to raise a concern, including a second contact if their supervisor is involved. Thank the person who speaks up and check the facts before drawing conclusions.',
  },
  {
    title: 'Let them teach it',
    text: 'Ask a newer employee to explain the rule to the next hire. Listen for gaps. If two people learned it differently, start by fixing the way you teach it.',
  },
]

export default function TeachThemToStealPage() {
  return (
    <>
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-10 py-12 md:grid-cols-[3fr_2fr] md:py-20">
          <div>
            <Link href="/publishing" className="eyebrow text-gold-soft hover:underline">Heiridium Publishing</Link>
            <h1 className="mt-6 text-[clamp(2.25rem,7.5vw,6rem)] leading-none font-semibold">
              Teach Them <em className="block text-gold-soft">to Steal</em>
            </h1>
            <p className="mt-6 max-w-xl font-serif text-2xl leading-tight md:text-4xl">{book.subtitle}</p>
            <p className="mt-5">By <Link href="/rebel-rob" className="font-semibold underline decoration-gold underline-offset-4">{book.author}</Link></p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <ButtonLink href="#updates" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">Get pre-order updates</ButtonLink>
              <a href="#brief" className="underline decoration-gold underline-offset-8">Try the team exercise ↓</a>
            </div>
          </div>
          <Image src={book.cover} alt="Teach Them to Steal cover showing a manager coaching a team at a shop counter"
            width={1024} height={1536} priority sizes="(min-width: 768px) 35vw, 70vw"
            className="mx-auto h-auto w-[70%] max-w-sm shadow-2xl md:w-full" />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div>
            <p className="eyebrow text-[#79551b]">Why that title?</p>
            <h2 className="mt-4 text-4xl leading-tight font-semibold md:text-5xl">Would your newest hire recognize theft if they saw it?</h2>
            <p className="mt-6 text-lg">When a veteran employee says, “We do this all the time,” a new hire hears permission. What happens if the veteran is wrong?</p>
            <p className="mt-4">Robert Bice wants managers to teach people exactly where the line is before anyone crosses it. That same habit helps a team learn what punctuality, trust and leadership look like on an ordinary shift.</p>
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
            <p className="eyebrow text-gold-soft">A five-minute team exercise</p>
            <h2 className="my-5 text-4xl font-semibold md:text-5xl">The damaged box</h2>
            <p>A shipment arrives with a crushed box. The product inside looks fine. At closing, a coworker puts it in their bag and says the manager lets people take damaged goods home. You’re on your second shift. What do you do?</p>
            <details className="mt-6 border-t border-gold/50 pt-4">
              <summary className="cursor-pointer font-semibold text-gold-soft">Open the manager’s discussion guide</summary>
              <p className="mt-4">Let everyone answer before you explain your policy. Show where the team can check it and who records permission. Practice asking, “Who can confirm this was approved?” If nobody knows, agree on a way to check before the item leaves.</p>
              <p className="mt-4">Close by asking a new hire to teach the rule back. If the answer surprises you, ask what made the rule unclear.</p>
            </details>
          </div>
          <div className="border-l-2 border-gold pl-6 md:pl-9">
            <h3 className="font-serif text-3xl leading-tight italic text-gold-soft">Ask the team</h3>
            <ol className="mt-6 list-decimal space-y-3 pl-5 marker:text-gold-soft">
              <li>What did you see, and what are you assuming?</li>
              <li>Who can give permission to take the item home?</li>
              <li>How could you check without accusing a coworker?</li>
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
        <h2 className="text-3xl font-semibold">Where does your team need a clearer standard?</h2>
        <ButtonLink variant="ink" href="/contact?focus=people">Talk with Rob →</ButtonLink>
      </Container>
    </>
  )
}
