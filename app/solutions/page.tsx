import Link from 'next/link'
import { ButtonLink } from '@/components/site/button-link'
import { Container } from '@/components/site/sections'
import { engagements } from '@/lib/content/engagements'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'People and Process Solutions for Business Owners | Heiridium',
  description: 'Compare four ways to work with Heiridium, from diagnosing a single bottleneck to changing how your team and technology work together.',
  path: '/solutions',
  image: '/images/advisory/workshop.webp',
})

export default function SolutionsPage() {
  return (
    <>
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow text-gold-soft">Heiridium advisory</p>
            <h1 className="mt-5 text-5xl leading-none font-semibold lg:text-7xl">
              What keeps landing <em className="text-gold-soft">back on your desk?</em>
            </h1>
            <p className="mt-6 max-w-lg text-lg">Choose the statement that sounds most like your week. We’ll show you where to start and what you’ll take away.</p>
            <Link href="/case-studies" className="mt-6 inline-block font-semibold text-gold-soft underline underline-offset-4">Explore business case studies →</Link>
          </div>
          <nav aria-label="Find an engagement" className="divide-y divide-gold-soft/35 border-y border-gold-soft/35">
            {engagements.map((item, index) => (
              <a key={item.slug} href={`#${item.slug}`} className="flex items-center gap-4 py-5 hover:text-gold-soft">
                <span aria-hidden="true" className="font-serif text-2xl text-gold-soft">0{index + 1}</span>
                {item.need}
                <span aria-hidden="true" className="ml-auto text-gold-soft">↓</span>
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <Container className="grid gap-x-14 gap-y-10 py-14 md:grid-cols-2 md:py-20">
        {engagements.map((item, index) => (
          <article key={item.slug} id={item.slug} className="flex scroll-mt-24 flex-col border-t border-gold pt-6">
            <p className="eyebrow text-[#79551b]">0{index + 1} &nbsp; / &nbsp; {item.lead}</p>
            <h2 className="mt-3 text-4xl font-semibold lg:text-5xl">{item.title}</h2>
            <p className="my-5">{item.example}</p>
            <div className="mt-auto bg-secondary p-5">
              <h3 className="text-2xl font-semibold">What you take away</h3>
              <p className="mt-1 text-base">{item.outcome}</p>
            </div>
            <ButtonLink variant="ink" href={`/contact?focus=${item.slug}`} className="mt-6 self-start px-4 text-center">
              Discuss {item.title} →
            </ButtonLink>
          </article>
        ))}
      </Container>

      <section className="bg-ink text-ivory">
        <Container className="flex flex-wrap items-center justify-between gap-6 py-12">
          <h2 className="text-4xl font-semibold md:text-5xl">Meet your virtual executives</h2>
          <div className="flex flex-wrap gap-6 font-medium text-gold-soft underline underline-offset-4">
            <Link href="/rebel-rob">Rebel Rob · People →</Link>
            <Link href="/maverick-mark">Maverick Mark · Process →</Link>
            <Link href="/tiffany-gilbaugh">Tiffany Gilbaugh · Experience →</Link>
          </div>
        </Container>
      </section>
    </>
  )
}
