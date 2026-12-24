import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ButtonLink } from '@/components/site/button-link'
import { Container } from '@/components/site/sections'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'About Heiridium | Our Advisory Team',
  description: 'Meet Robert Bice, Mark Gilbaugh and Tiffany Gilbaugh. Learn how Heiridium helps owners lead teams, simplify work and improve client communication.',
  path: '/about',
  image: '/images/advisory/workshop.webp',
})

const advisors = [
  {
    name: 'Robert Bice',
    role: 'Rebel Rob · Virtual CHRO',
    image: '/images/advisory/rob-preview.webp',
    question: 'Does everyone know what good work looks like?',
    bio: 'Rob helps managers turn unwritten expectations into habits they can teach. From showing up on time to handling a missed commitment, he shows leaders how to set a standard and follow through fairly.',
    href: '/rebel-rob',
    link: 'Work with Rob',
  },
  {
    name: 'Mark Gilbaugh',
    role: 'Maverick Mark · Virtual CTO',
    image: '/images/advisory/mark-preview.webp',
    question: 'What could we stop doing tomorrow?',
    bio: 'Mark has flown Army Black Hawks, built swimming pools and led software teams. His Mission First Development approach starts with the decision a customer needs to make. Then he works backward to see what your team can simplify, automate or build.',
    href: '/maverick-mark',
    link: 'Work with Mark',
  },
  {
    name: 'Tiffany Gilbaugh',
    role: 'Virtual Chief Experience Officer',
    image: null,
    question: 'Does your customer know what happens next?',
    bio: 'Tiffany draws on her real estate experience to help teams spot missed updates, smooth out handoffs and follow through on promises to clients.',
    href: '/tiffany-gilbaugh',
    link: 'Work with Tiffany',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[6fr_5fr] lg:gap-16">
          <div>
            <p className="eyebrow text-gold-soft">About Heiridium</p>
            <h1 className="mt-5 text-5xl leading-none font-semibold md:text-7xl">
              Your team can do more <em className="text-gold-soft">without waiting for you.</em>
            </h1>
            <p className="my-7 max-w-xl text-lg leading-relaxed">
              When every decision lands on your desk, your team may need clearer expectations, a simpler process or both. We help you work out which one to fix first.
            </p>
            <ButtonLink href="#advisors" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">
              Meet your advisors ↓
            </ButtonLink>
          </div>
          <div className="relative aspect-[4/3] border-b-4 border-gold">
            <Image src="/images/advisory/workshop.webp" alt="" fill priority sizes="(min-width: 1024px) 44vw, 100vw" className="object-cover object-[50%_35%]" />
          </div>
        </Container>
      </section>

      <section id="advisors" className="scroll-mt-20 py-16 md:py-24">
        <Container>
          <p className="eyebrow">Your advisors</p>
          <h2 className="mt-3 text-4xl font-semibold text-ink md:text-5xl">Three questions we bring to every business</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            {advisors.map((advisor) => (
              <article key={advisor.name} className="flex flex-col border-t border-gold pt-7">
                <div className="flex flex-wrap items-center gap-5">
                  {advisor.image ? <Image src={advisor.image} alt="" width={220} height={208} className="w-28" /> : (
                    <span aria-hidden="true" className="grid aspect-[220/208] w-28 place-items-center rounded-full bg-ink font-serif text-4xl text-gold-soft">TG</span>
                  )}
                  <div>
                    <h3 className="text-3xl font-semibold text-ink">{advisor.name}</h3>
                    <p className="mt-1 text-sm font-medium">{advisor.role}</p>
                  </div>
                </div>
                <p className="mt-6 font-serif text-3xl leading-tight font-semibold italic">{advisor.question}</p>
                <p className="mt-4 mb-6 max-w-prose leading-relaxed text-muted-foreground">{advisor.bio}</p>
                <Link href={advisor.href} className="mt-auto self-start font-semibold underline decoration-gold underline-offset-8">
                  {advisor.link} →
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">How we work together</p>
            <h2 className="mt-4 text-4xl leading-tight font-semibold text-ink md:text-5xl">
              Why ask for 160 answers when four will do?
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed">
              A financial services firm asked clients for roughly 160 details before work could begin. The first decision was much smaller. Which plan fit the client? Four answers could point the team in the right direction.
            </p>
            <Link href="/case-studies#intake" className="mt-5 inline-block font-semibold underline decoration-gold underline-offset-4">Read the intake case study →</Link>
          </div>
          <div className="space-y-6">
            <div className="border-t border-gold pt-5">
              <h3 className="text-2xl font-semibold">Mark looks at the form.</h3>
              <p className="mt-2 leading-relaxed">Which answers change the recommendation? Ask those questions first. Save supporting documents for the step that requires them.</p>
            </div>
            <div className="border-t border-gold pt-5">
              <h3 className="text-2xl font-semibold">Rob looks at the handoff.</h3>
              <p className="mt-2 leading-relaxed">Who can recommend a plan? Give that person a clear rule for moving forward and an example of when to ask for help.</p>
            </div>
            <div className="border-t border-gold pt-5">
              <h3 className="text-2xl font-semibold">Tiffany looks at the reply.</h3>
              <p className="mt-2 leading-relaxed">After the client submits the form, do they know who will call, when to expect a reply and what to have ready?</p>
            </div>
            <Link href="/solutions" className="inline-block font-semibold underline decoration-gold underline-offset-8">Explore joint solutions →</Link>
          </div>
        </Container>
      </section>

      <aside className="py-10">
        <Container>
          <h2 className="text-2xl font-semibold">Our commitment to owners</h2>
          <p className="mt-2 max-w-4xl text-muted-foreground">We keep your plans confidential and explain our recommendations in plain language. If Heiridium is a prospective buyer, we disclose our interest and encourage independent legal, financial and valuation advice.</p>
        </Container>
      </aside>

      <section className="bg-ink py-16 text-ivory">
        <Container className="flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-semibold">What keeps coming back to your desk?</h2>
            <p className="mt-4 text-lg">Bring one recent example. We’ll walk through where the work stopped and who needs to make the next decision.</p>
          </div>
          <ButtonLink href="/contact?focus=both" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">Talk with Rob and Mark →</ButtonLink>
        </Container>
      </section>
    </>
  )
}
