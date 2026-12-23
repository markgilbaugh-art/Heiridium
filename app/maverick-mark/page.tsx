import Image from 'next/image'
import Link from 'next/link'
import { ButtonLink } from '@/components/site/button-link'
import { Container } from '@/components/site/sections'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Maverick Mark | Virtual CTO for Business Owners | Heiridium',
  description: 'Map a costly workflow with Mark Gilbaugh. Decide what to simplify, where AI can help and when to commission custom software.',
  path: '/maverick-mark',
  image: '/images/industries/technology-it-services.png',
})

const decisions = [
  {
    title: 'Simplify',
    question: '“Why do we need all this information?”',
    example: 'Take a customer intake form. Which answers change the next decision? Ask those questions first and save the rest for the step that needs them.',
  },
  {
    title: 'Connect',
    question: '“Why are we typing this twice?”',
    example: 'Follow an accepted estimate into scheduling. If the office retypes the address, scope and price, check whether your existing tools can pass those details along.',
  },
  {
    title: 'Build',
    question: '“What if no tool fits our business?”',
    example: 'If your estimating rules are unique, prototype one quote. Compare it with a job you’ve already priced before committing to a custom application.',
  },
]

export default function ProcessPage() {
  return (
    <>
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-9 py-12 md:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow text-gold-soft">Process &nbsp; / &nbsp; Virtual CTO</p>
            <h1 className="mt-5 text-5xl leading-none font-semibold lg:text-7xl">
              Put technology to work <em className="text-gold-soft">on your terms.</em>
            </h1>
            <p className="my-7 max-w-lg text-lg">
              Show Maverick Mark one job that takes too long. Together you’ll decide what to eliminate, what to automate and what’s worth building.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <ButtonLink href="/contact?focus=process" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">Talk with Mark →</ButtonLink>
              <a className="underline decoration-gold-soft underline-offset-8" href="#decisions">Find a starting point</a>
            </div>
          </div>
          <Image src="/images/industries/technology-it-services.png" width={1200} height={896} priority alt="A team reviewing software together in a workshop office" className="h-auto w-full" />
        </Container>
      </section>

      <section id="decisions" className="scroll-mt-20 py-14 md:py-20">
        <Container>
          <p className="eyebrow text-[#79551b]">Process strategy</p>
          <h2 className="mt-3 text-4xl font-semibold md:text-6xl">Where does work slow down?</h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {decisions.map(({ title, question, example }) => (
              <article key={title} className="border-t border-gold pt-5">
                <p className="eyebrow text-[#79551b]">{title}</p>
                <h3 className="my-4 text-3xl leading-tight font-semibold">{question}</h3>
                <p>{example}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-14 md:py-20">
        <Container className="grid items-center gap-9 md:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex items-center gap-5 md:block">
            <Image src="/images/advisory/mark-preview.webp" alt="" width={220} height={208} className="w-28 md:w-52" />
            <div>
              <h2 className="text-4xl font-semibold md:mt-4">Maverick Mark</h2>
              <p className="eyebrow mt-2 text-[#79551b]">Virtual CTO</p>
            </div>
          </div>
          <div>
            <h3 className="text-4xl font-semibold md:text-5xl">Mission first. Plan the whole. Build in order.</h3>
            <p className="my-5">Mark Gilbaugh has flown Army Black Hawks, built swimming pools and led software teams. He brings the same question to each project. What has to be true before we start the next step?</p>
            <p>In a Process Strategy engagement, you and Mark map the workflow, sketch the screens and test the exceptions. You leave with a plan showing what to buy, where AI can help and which parts to build first.</p>
            <p className="mt-5">Use the plan with your own team or ask Heiridium to scope and build the product for you.</p>
            <ButtonLink variant="ink" href="/contact?focus=process" className="mt-7">Plan a project with Mark →</ButtonLink>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-14 text-ivory md:py-20">
        <Container className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow text-gold-soft">People + Process</p>
            <h2 className="mt-4 text-4xl font-semibold md:text-5xl">Who follows up on the quote?</h2>
          </div>
          <div>
            <p>Software can flag a quote that’s been sitting for three days. Someone still needs to make the call. Mark can set up the reminder while Rebel Rob helps your team agree on who owns the follow-up.</p>
            <div className="mt-6 flex flex-wrap gap-6 font-medium text-gold-soft underline underline-offset-4">
              <Link href="/contact?focus=both">Ask for a joint assessment →</Link>
              <Link href="/rebel-rob">Meet Rob →</Link>
            </div>
          </div>
        </Container>
      </section>

      <Container className="flex flex-wrap items-center justify-between gap-6 py-10">
        <div>
          <p className="eyebrow text-[#79551b]">Heiridium Publishing</p>
          <h2 className="mt-2 text-4xl font-semibold">Mission First Development</h2>
          <p className="mt-2">How AI Is Putting Business Owners in Command of Software Development</p>
        </div>
        <ButtonLink href="/publishing?book=mission-first-development#updates" variant="ink">Get pre-order updates →</ButtonLink>
      </Container>
    </>
  )
}
