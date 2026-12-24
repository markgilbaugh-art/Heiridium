import { FeaturedShelf } from '@/components/books/featured-shelf'
import { PublishingLogo } from '@/components/books/publishing-logo'
import Image from 'next/image'
import { ButtonLink } from '@/components/site/button-link'
import { Container } from '@/components/site/sections'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Virtual CHRO, CTO & CXO for Business Owners | Heiridium',
  description: 'Find out where work gets stuck. Meet Robert Bice, Mark Gilbaugh and Tiffany Gilbaugh for help with people, processes and client experience.',
  path: '/',
  image: '/images/advisory/workshop.webp',
})

const paths = [
  { title: 'People', problem: 'My team needs clearer direction.', action: 'Explore HR', href: '/rebel-rob' },
  { title: 'Process', problem: 'Our systems slow us down.', action: 'Explore technology', href: '/maverick-mark' },
  { title: 'Experience', problem: 'Clients keep chasing updates.', action: 'Explore client experience', href: '/tiffany-gilbaugh' },
  { title: 'Unsure?', problem: 'I need help finding the cause.', action: 'Take the assessment', href: '/assessment' },
]

const executives = [
  {
    id: 'people', name: 'Rebel Rob', role: 'Virtual CHRO', image: 'rob-preview', first: 'Rob', href: '/rebel-rob',
    summary: 'Leadership, culture and accountability.',
  },
  {
    id: 'process', name: 'Maverick Mark', role: 'Virtual CTO', image: 'mark-preview', first: 'Mark', href: '/maverick-mark',
    summary: 'AI, automation and custom software.',
  },
  {
    id: 'experience', name: 'Tiffany Gilbaugh', role: 'Virtual CXO', image: null, first: 'Tiffany', href: '/tiffany-gilbaugh',
    summary: 'Client communication, handoffs and follow-up.',
  },
]

const gold = 'bg-gold-soft text-ink hover:bg-[#ebcd88] font-semibold'
const textLink = 'font-semibold text-base underline decoration-gold underline-offset-8 hover:decoration-2'
const heading = 'flex items-center justify-center gap-6 text-center text-4xl md:text-6xl font-semibold leading-tight before:h-px before:flex-1 before:bg-gold/60 after:h-px after:flex-1 after:bg-gold/60'

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ivory">
        <div className="relative aspect-[2/1] md:absolute md:inset-y-0 md:right-0 md:w-[55%] md:aspect-auto">
          <Image src="/images/advisory/workshop.webp" alt="" fill priority className="object-cover object-[50%_35%]" />
          <div className="absolute inset-0 bg-linear-to-t from-ink via-transparent md:bg-linear-to-r md:via-ink/10" />
        </div>
        <Container className="relative pb-12 md:py-20 lg:py-24">
          <div className="md:w-[53%]">
            <p className="eyebrow text-gold-soft">Virtual CHRO &nbsp; / &nbsp; Virtual CTO &nbsp; / &nbsp; Virtual CXO</p>
            <h1 className="mt-6 text-[clamp(2.6rem,5.15vw,4.5rem)] leading-[1.02] font-semibold tracking-tight">
              You built a business.<br />Now build one that<br />works <em className="text-gold-soft">without you.</em>
            </h1>
            <p className="my-8 max-w-md text-lg leading-relaxed md:text-xl">We help owners lead stronger teams, simplify daily work and keep clients informed.</p>
            <div className="flex flex-wrap items-center gap-6">
              <ButtonLink href="/assessment" className={gold}>Assess My Business</ButtonLink>
              <a href="#team" className={textLink}>Meet the team →</a>
            </div>
          </div>
        </Container>
      </section>

      <section id="assessment" className="scroll-mt-20 py-12 md:py-16">
        <Container>
          <h2 className={heading}>What’s holding you back?</h2>
          <div className="mt-8 grid divide-y divide-gold/40 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {paths.map((path, i) => (
              <a key={path.title} href={path.href} className="group py-5 md:px-8 md:first:pl-0 md:last:pr-0">
                <span aria-hidden="true" className="font-serif text-3xl font-bold text-[#876321]">0{i + 1}</span>
                <h3 className="text-4xl font-semibold xl:text-5xl">{path.title}</h3>
                <p className="my-3">{path.problem}</p>
                <span className="font-semibold group-hover:underline">{path.action} →</span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section id="team" className="scroll-mt-20 bg-secondary py-12 md:py-16">
        <Container>
          <h2 className={heading}>Meet your virtual executives</h2>
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-3">
            {executives.map((person) => (
              <article id={person.id} key={person.id} className="grid scroll-mt-24 items-center gap-6 sm:grid-cols-[44%_1fr] lg:grid-cols-1">
                {person.image ? <Image src={`/images/advisory/${person.image}.webp`} alt="" width={220} height={208}
                  className="w-full max-w-[220px] justify-self-center" /> : (
                  <span aria-hidden="true" className="grid aspect-[220/208] w-full max-w-[220px] place-items-center justify-self-center rounded-full bg-ink font-serif text-7xl text-gold-soft">TG</span>
                )}
                <div>
                  <h3 className="text-4xl font-semibold xl:text-5xl">{person.name}</h3>
                  <p className="eyebrow mt-2 text-[#79551b]">{person.role}</p>
                  <p className="my-4">{person.summary}</p>
                  <a href={person.href} className="block font-semibold hover:underline">Meet {person.first} →</a>
                  <a className="mt-4 inline-block text-sm font-semibold underline underline-offset-4" href={`/contact?focus=${person.id}`}>Talk with {person.first} →</a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="books" className="scroll-mt-20 bg-[#091221] text-ivory">
        <Container className="grid items-center gap-6 py-10 md:grid-cols-[2fr_3fr]">
          <div>
            <PublishingLogo />
            <h2 className="my-7 text-5xl leading-none font-semibold lg:text-7xl">Ideas for owners who build.</h2>
            <ButtonLink href="/publishing" className={gold}>Explore all three books</ButtonLink>
          </div>
          <FeaturedShelf />
        </Container>
      </section>
      <Container className="flex flex-wrap items-center justify-between gap-5 py-8">
        <h2 className="text-4xl font-semibold md:text-5xl">People. Process. Performance.</h2>
        <ButtonLink href="/assessment" variant="ink">Assess My Business →</ButtonLink>
      </Container>
    </>
  )
}
