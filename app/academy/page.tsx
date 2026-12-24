import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ArticleCard } from '@/components/academy/article-card'
import { Container, SectionHeading } from '@/components/site/sections'
import { getArticlesForIndustry, getArticlesForTopic, getLiveArticles } from '@/lib/content/articles'
import { industryCategories, industrySpecialties } from '@/lib/content/industries'
import { accentClasses } from '@/lib/content/books'
import { topics } from '@/lib/content/topics'
import { pageMetadata } from '@/lib/site'
import { GuideLibrary } from '@/components/academy/guide-library'
import { FieldLessons } from '@/components/academy/field-lessons'
import { FeaturedShelf } from '@/components/books/featured-shelf'
import { ButtonLink } from '@/components/site/button-link'
import { cn } from '@/lib/utils'

export const revalidate = 3600

export const metadata: Metadata = pageMetadata({
  title: 'Heiridium Academy | People and Process Guides',
  description:
    'Try team exercises from Rebel Rob and Maverick Mark and search business guides by topic or industry.',
  path: '/academy',
  image: '/images/advisory/workshop.webp',
})

export default function AcademyPage() {
  const latest = getLiveArticles()
  return (
    <>
      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[3fr_2fr]">
          <div>
            <p className="eyebrow text-gold-soft">Heiridium Academy</p>
            <h1 className="mt-5 text-5xl leading-none font-semibold md:text-7xl">
              Bring one problem. <em className="text-gold-soft">Leave with a plan.</em>
            </h1>
            <p className="my-7 max-w-xl text-lg">Work through a real decision with your team. Start with a short exercise from Rebel Rob and Maverick Mark or find a guide for your industry.</p>
            <div className="flex flex-wrap items-center gap-6">
              <ButtonLink href="#lessons" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">Try an exercise</ButtonLink>
              <a href="#guides" className="underline decoration-gold-soft underline-offset-8">Search guides ↓</a>
            </div>
          </div>
          <aside className="border-l border-gold/50 pl-6 md:pl-10">
            <p className="eyebrow text-gold-soft">Browse the Academy</p>
            <nav aria-label="Academy sections" className="mt-4 divide-y divide-ivory/20 font-serif text-3xl">
              {[
                ['Field exercises', '#lessons'],
                ['Latest guides', '#guides'],
                ['Business topics', '#topics'],
                ['Industries', '#industries'],
              ].map(([label, href]) => (
                <a key={href} href={href} className="flex items-center justify-between py-3 hover:text-gold-soft">
                  {label}<ArrowRight aria-hidden="true" className="size-5 text-gold-soft" />
                </a>
              ))}
            </nav>
          </aside>
        </Container>
      </section>

      <FieldLessons />

      <section id="guides" className="scroll-mt-20 bg-secondary py-14 md:py-20">
        <Container>
          <SectionHeading eyebrow="Guide library" title="Find a guide for your business" />
          <GuideLibrary guides={latest.map((article) => ({
            slug: article.slug,
            searchText: [article.title, article.summary, topics.find((topic) => topic.slug === article.topic)?.name].join(' ').toLowerCase(),
            card: <ArticleCard article={article} />,
          }))} />
        </Container>
      </section>

      <section id="topics" className="scroll-mt-20 py-14 md:py-20">
        <Container>
          <SectionHeading eyebrow="Topic hubs" title="Browse by stage" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {topics.map((t) => {
              const count = getArticlesForTopic(t.slug).length
              return (
                <Link
                  key={t.slug}
                  href={`/academy/topics/${t.slug}`}
                  className={cn('group flex flex-col border-t-4 bg-card p-8 transition-colors hover:bg-secondary', accentClasses[t.accent].border)}
                >
                  <h2 className="flex items-center justify-between text-3xl font-semibold text-ink">
                    {t.name}
                    <ArrowRight className="size-5 text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </h2>
                  <p className="mt-3 text-muted-foreground">{t.description}</p>
                  <p className="mt-6 text-sm font-medium text-ink">{`${count} ${count === 1 ? 'guide' : 'guides'}`}</p>
                </Link>
              )
            })}
          </div>
        </Container>
      </section>

      <section id="industries" className="scroll-mt-20 border-t border-border py-14 md:py-20">
        <Container>
          <SectionHeading eyebrow="Industries" title="Browse by industry" />
          <ul className="mt-12 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
            {industryCategories.map((ind) => {
              const count = getArticlesForIndustry(ind.slug).length
              const specialties = industrySpecialties.filter((s) => s.parent === ind.slug)
              return (
                <li key={ind.slug} className="flex flex-col bg-background p-8">
                  <Link href={`/academy/industries/${ind.slug}`} className="group">
                    <h3 className="flex items-center justify-between gap-4 text-2xl font-semibold text-ink">
                      {ind.name}
                      <ArrowRight className="size-5 shrink-0 text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </h3>
                  </Link>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{ind.academyIntro}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    <span className="font-medium text-ink">{`${count} ${count === 1 ? 'guide' : 'guides'}`}</span>
                    {specialties.map((s) => (
                      <Link key={s.slug} href={`/academy/industries/${s.slug}`} className="text-ink underline underline-offset-4 hover:text-gold">
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-ink text-ivory">
        <Container className="grid items-center gap-10 py-14 md:grid-cols-2">
          <div>
            <p className="eyebrow text-gold-soft">Heiridium Publishing</p>
            <h2 className="my-5 text-4xl font-semibold md:text-5xl">Read more from Robert Bice and Mark Gilbaugh.</h2>
            <ButtonLink href="/publishing" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">Explore all three books</ButtonLink>
          </div>
          <FeaturedShelf />
        </Container>
      </section>
    </>
  )
}
