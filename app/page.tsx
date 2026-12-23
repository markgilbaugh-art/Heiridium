import Image from 'next/image'
import { ButtonLink } from '@/components/site/button-link'
import { Container } from '@/components/site/sections'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Virtual CHRO & CTO for Business Owners | Heiridium',
  description: 'Find out where work gets stuck. Rebel Rob helps managers lead teams and Maverick Mark designs better workflows, automation and software.',
  path: '/',
  image: '/images/advisory/workshop.webp',
})

const paths = [
  { title: 'People', problem: 'My team needs clearer direction.', action: 'Explore HR', href: '/rebel-rob' },
  { title: 'Process', problem: 'Our systems slow us down.', action: 'Explore technology', href: '#process' },
  { title: 'Both', problem: 'I need help finding the cause.', action: 'Start a joint assessment', href: '/contact?focus=both' },
]

const executives = [
  {
    id: 'people', name: 'Rebel Rob', role: 'Virtual CHRO', image: 'rob-preview', first: 'Rob',
    summary: 'Leadership, culture and accountability.',
  },
  {
    id: 'process', name: 'Maverick Mark', role: 'Virtual CTO', image: 'mark-preview', first: 'Mark',
    summary: 'AI, automation and custom software.',
    detail: 'Show Mark one task that takes too long. He’ll map the workflow, remove unnecessary steps and help you decide what to automate, buy or build.',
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
            <p className="eyebrow text-gold-soft">Virtual CHRO &nbsp; / &nbsp; Virtual CTO</p>
            <h1 className="mt-6 text-[clamp(2.6rem,5.15vw,4.5rem)] leading-[1.02] font-semibold tracking-tight">
              You built a business.<br />Now build one that<br />works <em className="text-gold-soft">without you.</em>
            </h1>
            <p className="my-8 max-w-md text-lg leading-relaxed md:text-xl">We help owners lead stronger teams and simplify the systems they rely on.</p>
            <div className="flex flex-wrap items-center gap-6">
              <ButtonLink href="#assessment" className={gold}>Assess My Business</ButtonLink>
              <a href="#team" className={textLink}>Meet the team →</a>
            </div>
          </div>
        </Container>
      </section>

      <section id="assessment" className="scroll-mt-20 py-12 md:py-16">
        <Container>
          <h2 className={heading}>What’s holding you back?</h2>
          <div className="mt-8 grid divide-y divide-gold/40 md:grid-cols-3 md:divide-x md:divide-y-0">
            {paths.map((path, i) => (
              <a key={path.title} href={path.href} className="group py-5 md:px-8 md:first:pl-0 md:last:pr-0">
                <span aria-hidden="true" className="font-serif text-3xl font-bold text-[#876321]">0{i + 1}</span>
                <h3 className="text-4xl font-semibold lg:text-5xl">{path.title}</h3>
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
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
            {executives.map((person) => (
              <article id={person.id} key={person.id} className="grid scroll-mt-24 items-center gap-6 sm:grid-cols-[44%_1fr]">
                <Image src={`/images/advisory/${person.image}.webp`} alt="" width={220} height={208}
                  className="w-full max-w-xs justify-self-center" />
                <div>
                  <h3 className="text-4xl font-semibold xl:text-5xl">{person.name}</h3>
                  <p className="eyebrow mt-2 text-[#79551b]">{person.role}</p>
                  <p className="my-4">{person.summary}</p>
                  {person.id === 'people' ? (
                    <a href="/rebel-rob" className="block font-semibold hover:underline">Meet Rob →</a>
                  ) : (
                    <details>
                      <summary className="cursor-pointer font-semibold hover:underline">Meet {person.first}</summary>
                      <p className="my-4 text-base">{person.detail}</p>
                    </details>
                  )}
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
            <div className="flex items-center gap-3">
              <svg aria-hidden="true" viewBox="0 0 44 50" className="w-11 text-gold-soft" fill="none" stroke="currentColor">
                <path strokeWidth="3" d="M22 2 42 13.5v23L22 48 2 36.5v-23Z" />
                <path strokeWidth="5" d="M15 15v20m14-20v20M15 25h14" />
              </svg>
              <span className="font-serif text-2xl tracking-[.16em]">HEIRIDIUM<span className="block text-center font-sans text-xs tracking-[.36em]">PUBLISHING</span></span>
            </div>
            <h2 className="my-7 text-5xl leading-none font-semibold lg:text-7xl">Ideas for owners who build.</h2>
            <ButtonLink href="/contact?focus=books" className={gold}>Ask about pre-orders</ButtonLink>
          </div>
          <Image src="/images/advisory/books.webp" alt="The Maverick Imperative and Mission First Development by Mark Gilbaugh"
            width={550} height={365} className="w-full [mask-image:linear-gradient(to_right,transparent,black_1%,black_99%,transparent)]" />
        </Container>
      </section>
      <Container className="flex flex-wrap items-center justify-between gap-5 py-8">
        <h2 className="text-4xl font-semibold md:text-5xl">People. Process. Performance.</h2>
        <ButtonLink href="#assessment" variant="ink">Assess My Business →</ButtonLink>
      </Container>
    </>
  )
}
