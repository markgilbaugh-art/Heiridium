'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { ButtonLink } from '@/components/site/button-link'

const questions = [
  {
    title: 'Did everyone agree on who was responsible and what “done” meant?',
    hint: 'For example, would sales and operations name the same person to follow up on an estimate?',
  },
  {
    title: 'Could that person finish the job with the tools and information they had?',
    hint: 'Think about missing details, duplicate entry or a routine approval that only you can give.',
  },
]

const answers = ['Yes', 'No', 'I’m not sure'] as const
type Answer = typeof answers[number]

function recommend(people: Answer, process: Answer) {
  if (people === 'No' && process === 'Yes') return {
    focus: 'people', title: 'Start with team expectations.',
    reason: 'The tools were there, but responsibility or the finish line was unclear.',
    action: 'Ask two team members separately who owns the next step and when it is due. Agree on one answer and write it down.',
    contact: 'Talk with Rob', href: '/rebel-rob', link: 'Explore people advisory',
  }
  if (people === 'Yes' && process === 'No') return {
    focus: 'process', title: 'Start with the workflow.',
    reason: 'The team understood the job. Something in the process kept them from finishing it.',
    action: 'Watch one person repeat the task. Note the first place they have to wait, switch tools or ask for missing information. Fix that step first.',
    contact: 'Talk with Mark', href: '/maverick-mark', link: 'Explore process advisory',
  }
  if (people === 'Yes' && process === 'Yes') return {
    focus: 'both', title: 'Check whether it happens again.',
    reason: 'You described clear expectations and adequate tools. This may have been a one-time exception.',
    action: 'Compare this job with one that went smoothly. If the same exception keeps coming up, bring both examples to Rob and Mark.',
    contact: 'Discuss the exception', href: '/academy', link: 'Try an Academy exercise',
  }
  return {
    focus: 'both', title: 'Review the handoff together.',
    reason: people === 'No' && process === 'No'
      ? 'Both unclear responsibilities and gaps in the workflow got in the way.'
      : 'There’s still a question about how responsibilities and tools fit together.',
    action: 'Ask the people on each side of the handoff to walk through the last job. Compare what one person sent with what the other expected to receive.',
    contact: 'Talk with Rob and Mark', href: '/solutions', link: 'Explore joint solutions',
  }
}

export function Assessment() {
  const [responses, setResponses] = useState<Answer[]>([])
  const panel = useRef<HTMLDivElement>(null)
  const question = questions[responses.length]
  const [first, second] = responses
  const result = first && second ? recommend(first, second) : null

  function change(next: Answer[]) {
    setResponses(next)
    requestAnimationFrame(() => {
      panel.current?.focus({ preventScroll: true })
      panel.current?.scrollIntoView({ block: 'nearest' })
    })
  }

  return (
    <div ref={panel} tabIndex={-1} aria-labelledby="assessment-title" role="group"
      className="min-w-0 scroll-mt-24 border-t-4 border-gold bg-ivory p-6 text-ink md:p-10">
      <p className="eyebrow text-[#79591c]">{result ? 'Your starting point' : `Question ${responses.length + 1} of 2`}</p>
      <h2 id="assessment-title" className="mt-4 text-3xl leading-tight font-semibold md:text-4xl">
        {result ? result.title : question.title}
      </h2>
      {result ? (
        <>
          <p className="mt-4">{result.reason}</p>
          <div className="my-6 border-y border-gold/50 py-5">
            <h3 className="text-2xl font-semibold">Try this today</h3>
            <p className="mt-2">{result.action}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <ButtonLink variant="ink" href={`/contact?focus=${result.focus}`}>{result.contact} →</ButtonLink>
            <Link className="text-sm font-semibold underline underline-offset-4" href={result.href}>{result.link}</Link>
          </div>
        </>
      ) : (
        <>
          <p className="mt-4">{question.hint}</p>
          <div className="mt-6 grid gap-3">
            {answers.map((answer) => (
              <button key={answer} type="button" onClick={() => change([...responses, answer])}
                className="flex cursor-pointer items-center justify-between border border-ink/30 px-5 py-3 text-left font-semibold hover:bg-ink hover:text-ivory focus-visible:outline-2 focus-visible:outline-ink">
                {answer}<span aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </>
      )}
      {responses.length > 0 && (
        <div className="mt-7 flex justify-between gap-4 text-sm underline-offset-4">
          <button type="button" className="cursor-pointer underline" onClick={() => change(responses.slice(0, -1))}>← Back</button>
          {result && <button type="button" className="cursor-pointer underline" onClick={() => change([])}>Start over</button>}
        </div>
      )}
    </div>
  )
}
