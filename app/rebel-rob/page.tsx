import { featuredBookPath, featuredBooks } from '@/lib/content/featured-books'
import Image from 'next/image'
import Link from 'next/link'
import { ButtonLink } from '@/components/site/button-link'
import { Container } from '@/components/site/sections'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Rebel Rob | Virtual CHRO for Business Owners | Heiridium',
  description: 'Work with Rebel Rob on attendance, leadership and follow-through. Identify where work gets stuck and give managers a plan they can put to use.',
  path: '/rebel-rob',
  image: '/images/industries/construction-trades.png',
})

const challenges = [
  {
    title: 'Attendance',
    question: '“Why can’t we start on time?”',
    action: 'Check how shifts are communicated, what “ready to work” means and how supervisors handle a late arrival. Track on-time starts across the team.',
  },
  {
    title: 'Leadership',
    question: '“Why does every decision come back to me?”',
    action: 'Take one decision you made twice this week. Give a manager the authority to make it, the limits to stay within and a clear reason to bring it back to you.',
  },
  {
    title: 'Accountability',
    question: '“Why do I have to keep reminding people?”',
    action: 'Walk through the last missed handoff. Agree on one owner, a due date and what the next person needs to receive before the work counts as done.',
  },
]

export default function PeoplePage() {
  const book = featuredBooks.find((item) => item.slug === 'rebel-rob-hr')!
  return (
    <>
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-9 py-12 md:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow text-gold-soft">People &nbsp; / &nbsp; Virtual CHRO</p>
            <h1 className="mt-5 text-5xl leading-none font-semibold lg:text-7xl">
              Build a team you can <em className="text-gold-soft">count on.</em>
            </h1>
            <p className="my-7 max-w-lg text-lg">
              When you step away, who makes the call? Rebel Rob works with owners and managers to set expectations, make decisions and follow through.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <ButtonLink href="/contact?focus=people" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">Talk with Rob →</ButtonLink>
              <a className="underline decoration-gold-soft underline-offset-8" href="#challenges">Find a starting point</a>
            </div>
          </div>
          <Image src="/images/industries/construction-trades.png" width={1200} height={896} priority alt="Two team members reviewing plans together in a workshop" className="h-auto w-full" />
        </Container>
      </section>

      <section id="challenges" className="scroll-mt-20 py-14 md:py-20">
        <Container>
          <p className="eyebrow text-[#79551b]">People strategy</p>
          <h2 className="mt-3 text-4xl font-semibold md:text-6xl">What keeps happening on your watch?</h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {challenges.map(({ title, question, action }) => (
              <article key={title} className="border-t border-gold pt-5">
                <p className="eyebrow text-[#79551b]">{title}</p>
                <h3 className="my-4 text-3xl leading-tight font-semibold">{question}</h3>
                <p>{action}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-14 md:py-20">
        <Container className="grid items-center gap-9 md:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex items-center gap-5 md:block">
            <Image src="/images/advisory/rob-preview.webp" alt="" width={220} height={208} className="w-28 md:w-52" />
            <div>
              <h2 className="text-4xl font-semibold md:mt-4">Rebel Rob</h2>
              <p className="eyebrow mt-2 text-[#79551b]">Virtual CHRO</p>
            </div>
          </div>
          <div>
            <h3 className="text-4xl font-semibold md:text-5xl">Bring one recurring problem.</h3>
            <p className="my-5">As your virtual chief human resources officer, Rob starts with the last time it happened. Together you’ll compare what the manager expected with what the employee understood.</p>
            <p>In a People Strategy engagement, you’ll work out who owns the next step, how the manager will coach the team and which result to check at the next team meeting.</p>
            <ButtonLink variant="ink" href="/contact?focus=people" className="mt-7">Request a conversation with Rob →</ButtonLink>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-14 text-ivory md:py-20">
        <Container className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow text-gold-soft">People + Process</p>
            <h2 className="mt-4 text-4xl font-semibold md:text-5xl">What if the system is getting in the way?</h2>
          </div>
          <div>
            <p>If a crew misses its start time because the schedule changed in three different places, another reminder won’t fix it. Rob can clarify who owns the schedule while Maverick Mark helps the team work from one reliable source.</p>
            <div className="mt-6 flex flex-wrap gap-6 font-medium text-gold-soft underline underline-offset-4">
              <Link href="/contact?focus=both">Ask for a joint assessment →</Link>
              <Link href="/maverick-mark">Meet Mark →</Link>
            </div>
          </div>
        </Container>
      </section>
      <Container className="flex flex-col items-center gap-8 py-12 sm:flex-row lg:gap-14">
        <Image src={book.cover} alt={`${book.title} by ${book.author}`} width={200} height={300}
          className="w-44 mix-blend-multiply lg:w-56" />
        <div>
          <p className="eyebrow text-[#79551b]">Heiridium Publishing · Forthcoming</p>
          <h2 className="mt-3 text-5xl font-semibold">{book.title}</h2>
          <p className="mt-2 font-semibold">By {book.author}</p>
          <p className="my-5 max-w-xl font-serif text-2xl leading-tight italic">{book.subtitle}</p>
          <ButtonLink href={featuredBookPath(book.slug)} variant="ink">Explore the book →</ButtonLink>
        </div>
      </Container>
    </>
  )
}
