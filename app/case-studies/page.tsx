import Link from 'next/link'
import { ButtonLink } from '@/components/site/button-link'
import { Container } from '@/components/site/sections'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Business Case Studies | Heiridium',
  description: 'See how business owners can shorten customer intake, teach a workplace standard and give engineers responsibility for repairs.',
  path: '/case-studies',
})

const studies = [
  {
    id: 'intake',
    label: 'Customer intake',
    source: 'Financial services · Anonymized case',
    title: 'Which questions actually change the recommendation?',
    problem: 'A firm asked clients for roughly 160 details before the team would begin. Clients had to hunt for records before they could find out which plan might fit.',
    decision: 'Mark worked backward from the first decision. Would the answer change which plan the team suggested? Whether the client owned a business and whether they planned to sell it were two questions that made a difference.',
    finding: 'Four answers were enough to suggest an initial plan. The team could ask for supporting records when it reached the step that required them. Clients would still need to complete the full review.',
    exercise: 'Print your intake form. Beside each question, write the first decision it changes. Move questions needed later to that step. Before removing a field, check whether you have an obligation to collect it.',
    measure: 'Track how many people finish the first step and how long they wait for a useful answer.',
    link: '/contact?focus=both',
    action: 'Review a customer handoff with Rob and Mark',
  },
  {
    id: 'training',
    label: 'Team training',
    source: 'People · Robert Bice’s training approach',
    title: 'What does a new hire learn from the person beside them?',
    problem: 'Imagine a coworker taking home a product with damaged packaging. They say the manager allows it. A new hire has no idea whether that is store policy or a favor someone granted once.',
    decision: 'Rob teaches employees what theft can look like in everyday situations. He asks managers to explain who can approve an exception and how to raise a concern privately.',
    finding: 'Ask two supervisors to explain the same exception. If their answers differ, a new hire could follow one set of instructions and still get corrected by the other supervisor.',
    exercise: 'At your next shift meeting, describe the damaged box. Have each person write down who can approve taking it home. Compare answers with the policy, then ask a new hire to explain the rule back.',
    measure: 'Repeat the question on another shift. Check whether employees can name the same approval process and a safe way to ask for help.',
    link: '/teach-them-to-steal#brief',
    action: 'Open Rob’s discussion guide',
  },
  {
    id: 'engineering',
    label: 'Software delivery',
    source: 'Technology · Heiridium internal trial',
    title: 'Who fixes the work when a test fails?',
    problem: 'An AI engineer could finish a feature, send it to a shared testing queue and start another task. When a test failed, the engineer had to reconstruct the original problem.',
    decision: 'We gave each engineer an isolated place to test, repair and retest its work. A separate reviewer still checked sensitive changes, and a different person or agent controlled integration.',
    finding: 'In one trial, three environments each passed all 13 checks. The runs overlapped for 9 minutes and 42 seconds. That established that the tests could run together. We still needed to measure how much time the team saved from start to release.',
    exercise: 'Pick one recurring defect. Write down when the team spotted it, who took it next and when the fix passed. Circle every point where someone had to relearn what happened.',
    measure: 'Compare time from failure to a verified repair on similar tasks. Track defects found after release too.',
    link: '/mission-first-development',
    action: 'Explore Mission First Development',
  },
]

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[3fr_2fr] lg:gap-20">
          <div>
            <p className="eyebrow text-gold-soft">Business case studies</p>
            <h1 className="mt-5 text-5xl leading-none font-semibold md:text-7xl">
              A form asked for about 160 details. <em className="text-gold-soft">Four shaped the first decision.</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg">Start with the work your customer or employee has to do. Which part helps them take the next step?</p>
          </div>
          <nav aria-label="Choose a case study" className="divide-y divide-gold-soft/35 border-y border-gold-soft/35">
            {studies.map((study, index) => (
              <a key={study.id} href={`#${study.id}`} className="flex items-center gap-4 py-5 font-semibold hover:text-gold-soft">
                <span className="font-serif text-2xl text-gold-soft">0{index + 1}</span>
                {study.label}<span aria-hidden="true" className="ml-auto">↓</span>
              </a>
            ))}
          </nav>
        </Container>
      </section>

      {studies.map((study, index) => (
        <article id={study.id} key={study.id} className={`scroll-mt-20 py-14 md:py-20 ${index % 2 ? 'bg-secondary' : ''}`}>
          <Container className="grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-20">
            <div>
              <p className="eyebrow text-[#79551b]">{study.source}</p>
              <h2 className="mt-4 text-4xl leading-tight font-semibold text-ink md:text-5xl">{study.title}</h2>
            </div>
            <div className="space-y-5">
              <p className="text-lg">{study.problem}</p>
              <p>{study.decision}</p>
              <p className="border-l-2 border-gold pl-5 font-medium">{study.finding}</p>
              <details className="border-y border-gold/50 py-4">
                <summary className="cursor-pointer font-semibold">Try this with your team<span className="sr-only"> for {study.label}</span></summary>
                <p className="mt-4">{study.exercise}</p>
                <p className="mt-3"><strong>What to measure</strong> · {study.measure}</p>
              </details>
              <Link href={study.link} className="inline-block font-semibold underline decoration-gold underline-offset-4">{study.action} →</Link>
            </div>
          </Container>
        </article>
      ))}

      <section className="bg-ink py-14 text-ivory">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-4xl font-semibold">Where does work stall in your business?</h2>
          <ButtonLink href="/assessment" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">Assess My Business →</ButtonLink>
        </Container>
      </section>
    </>
  )
}
