import Link from 'next/link'
import { Container } from '@/components/site/sections'

const lessons = [
  {
    track: 'People',
    title: 'What does “on time” mean?',
    prompt: 'Your crew arrives at eight. The first truck leaves at eight thirty. Which time did everyone agree to?',
    steps: [
      'Ask the supervisor and a crew member to describe the first fifteen minutes of a shift separately.',
      'Compare their answers. Who checks the work order? Who loads the truck? What needs to be ready the day before?',
      'Agree on a departure target and a loading plan. After five shifts, review what actually delayed departures.',
    ],
    link: 'Meet Rebel Rob',
    href: '/rebel-rob',
  },
  {
    track: 'Process',
    title: 'Shorten the intake form',
    prompt: 'Before asking a customer another question, identify the decision their answer will change.',
    steps: [
      'Pick one decision, such as whether a job falls inside your service area.',
      'Mark every field needed for that decision. Keep required checks and move later questions to the step where the answer matters.',
      'Walk through the shorter form with a colleague. Compare completion time and check whether the same jobs qualify.',
    ],
    link: 'Meet Maverick Mark',
    href: '/maverick-mark',
  },
  {
    track: 'People + Process',
    title: 'Find the missed handoff',
    prompt: 'A customer accepted the estimate on Monday. By Friday, nobody had called to schedule the work.',
    steps: [
      'Trace the last accepted estimate. Find who saw the acceptance and where the next task appeared.',
      'Name one person responsible for the callback. Agree on a deadline and have the system flag overdue work.',
      'Review the next ten estimates. Count how many customers got a call by the deadline and investigate each miss.',
    ],
    link: 'Explore joint support',
    href: '/solutions#business-transformation',
  },
]

export function FieldLessons() {
  return (
    <section id="lessons" className="scroll-mt-20 py-14 md:py-20">
      <Container>
        <p className="eyebrow text-[#79551b]">Field exercises</p>
        <h2 className="mt-3 text-4xl font-semibold md:text-6xl">Try this at your next team meeting.</h2>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-3">
          {lessons.map((lesson) => (
            <article key={lesson.track} className="border-t border-gold pt-5">
              <p className="eyebrow text-[#79551b]">{lesson.track}</p>
              <h3 className="mt-3 text-3xl font-semibold">{lesson.title}</h3>
              <p className="my-4">{lesson.prompt}</p>
              <details className="border-y border-border py-3">
                <summary className="cursor-pointer font-semibold hover:underline">
                  Show the exercise<span className="sr-only"> for {lesson.track}</span>
                </summary>
                <ol className="mt-4 list-decimal space-y-3 pl-5 text-base marker:text-[#79551b]">
                  {lesson.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </details>
              <Link href={lesson.href} className="mt-5 inline-block text-sm font-medium underline underline-offset-4">{lesson.link} →</Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
