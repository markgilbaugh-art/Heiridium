import Link from 'next/link'
import { ButtonLink } from '@/components/site/button-link'
import { Container } from '@/components/site/sections'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Tiffany Gilbaugh | Virtual Chief Experience Officer | Heiridium',
  description: 'Walk through your customer experience with Tiffany Gilbaugh. Find confusing handoffs, set expectations and give clients a clear next step.',
  path: '/tiffany-gilbaugh',
})

const moments = [
  {
    title: 'The first inquiry',
    question: 'I sent the form. Did anyone get it?',
    change: 'Confirm what arrived, name the person who will reply and give a time the customer can count on.',
    check: 'Read the last confirmation your company sent. Could a customer tell when to expect a human reply?',
  },
  {
    title: 'The handoff',
    question: 'Why am I telling you all this again?',
    change: 'Introduce the next person and summarize what the customer has already shared. Give the customer a chance to correct it.',
    check: 'Follow one request from sales to service. Count how many questions the customer had to answer twice.',
  },
  {
    title: 'The waiting period',
    question: 'Should I call again or keep waiting?',
    change: 'Promise the next update even when you can’t promise the outcome. Put someone in charge of keeping that promise.',
    check: 'Compare the last five promised updates with the actual messages. How often did the client have to ask first?',
  },
  {
    title: 'After delivery',
    question: 'Who do I call if something goes wrong?',
    change: 'Leave the customer with one clear contact and a simple way to ask for help after the work is complete.',
    check: 'Open your final email on a phone. How long does it take to find the right person to contact?',
  },
]

export default function TiffanyGilbaughPage() {
  return (
    <>
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[3fr_2fr] lg:gap-20">
          <div>
            <p className="eyebrow text-gold-soft">Tiffany Gilbaugh · Virtual Chief Experience Officer</p>
            <h1 className="mt-6 text-5xl leading-none font-semibold md:text-7xl">
              Your team knows what happens next. <em className="text-gold-soft">Does your client?</em>
            </h1>
            <p className="my-7 max-w-xl text-lg leading-relaxed">Tiffany helps business owners find the moments when customers feel forgotten, have to repeat themselves or pick up the phone just to get an update.</p>
            <div className="flex flex-wrap items-center gap-6">
              <ButtonLink href="/contact?focus=experience" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">Talk with Tiffany →</ButtonLink>
              <a href="#walkthrough" className="underline decoration-gold underline-offset-8">Check your client experience ↓</a>
            </div>
          </div>
          <aside className="border-t-4 border-gold bg-ivory p-6 text-ink md:p-9">
            <p className="eyebrow text-[#79551b]">Example · After a home inspection</p>
            <h2 className="mt-5 font-serif text-3xl font-semibold">Two ways to give the same update</h2>
            <p className="my-5 text-muted-foreground">“We’re waiting on the seller. I’ll keep you posted.”</p>
            <div className="border-t border-gold/60 pt-5">
              <p className="eyebrow text-[#79551b]">With a clear next step</p>
              <p className="mt-3 font-serif text-2xl leading-snug">“I sent your repair request to the seller’s agent this morning. You don’t need to do anything right now. I’ll call you by 4 today, even if I’m still waiting for an answer.”</p>
            </div>
          </aside>
        </Container>
      </section>

      <section id="walkthrough" className="scroll-mt-20 py-16 md:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div>
            <p className="eyebrow text-[#79551b]">A client experience check</p>
            <h2 className="mt-4 text-4xl font-semibold md:text-5xl">Walk through one customer’s week.</h2>
            <p className="mt-5 text-lg">Choose a recent job. Set aside the internal notes and read only what the customer received. Open each question to see what to check.</p>
          </div>
          <div className="divide-y divide-gold/60 border-y border-gold/60">
            {moments.map((moment, index) => (
              <details key={moment.title} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <span>
                    <span className="eyebrow text-[#79551b]">0{index + 1} · {moment.title}</span>
                    <span className="mt-2 block font-serif text-2xl font-semibold md:text-3xl">{moment.question}</span>
                  </span>
                  <span aria-hidden="true" className="text-3xl group-open:rotate-45">+</span>
                </summary>
                <p className="mt-5">{moment.change}</p>
                <p className="mt-4 border-l-2 border-gold pl-4">{moment.check}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-16">
        <Container className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow text-[#79551b]">Working with Tiffany</p>
            <h2 className="mt-4 text-4xl font-semibold">Bring the message that made a client call you.</h2>
          </div>
          <div>
            <p className="text-lg">Tiffany draws on her real estate experience to help you see a transaction from the client’s side. Start with a de-identified example. Work out what the client needed to know, who could answer and when the next update should arrive.</p>
            <p className="mt-5">If the issue is deciding who owns the follow-up, <Link href="/rebel-rob" className="font-semibold underline underline-offset-4">Rob can help your team</Link>. If your tools lose the request between departments, <Link href="/maverick-mark" className="font-semibold underline underline-offset-4">Mark can review the workflow</Link>.</p>
          </div>
        </Container>
      </section>
      <section className="bg-ink py-14 text-ivory">
        <Container className="flex flex-wrap items-center justify-between gap-8">
          <h2 className="text-4xl font-semibold">Which update do clients keep chasing?</h2>
          <ButtonLink href="/contact?focus=experience" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">Plan a review with Tiffany →</ButtonLink>
        </Container>
      </section>
    </>
  )
}
