import { FeaturedShelf } from '@/components/books/featured-shelf'
import Link from 'next/link'
import { PublishingLogo } from '@/components/books/publishing-logo'
import { BookUpdatesForm } from '@/components/forms/book-updates-form'
import { ButtonLink } from '@/components/site/button-link'
import { Container } from '@/components/site/sections'
import { featuredBooks } from '@/lib/content/featured-books'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Heiridium Publishing | Books by Mark Gilbaugh and Robert Bice',
  description: 'Explore three forthcoming books on leadership, technology and developing new leaders. Sign up to hear when pre-orders open.',
  path: '/publishing',
  image: '/images/advisory/books.webp',
})

export default async function PublishingPage({
  searchParams,
}: {
  searchParams: Promise<{ book?: string }>
}) {
  const { book } = await searchParams
  const selected = featuredBooks.find((item) => item.slug === book)
  return (
    <>
      <section className="bg-[#091221] text-ivory">
        <Container className="grid items-center gap-8 py-12 md:grid-cols-[4fr_5fr] lg:py-16">
          <div>
            <PublishingLogo />
            <h1 className="mt-8 text-5xl leading-none font-semibold lg:text-7xl">
              Lead your people.<br /><em className="text-gold-soft">Build your systems.</em>
            </h1>
            <p className="my-7 max-w-md text-lg">Three forthcoming books from Mark Gilbaugh and Robert Bice on leading a team, building software and teaching the next generation to lead.</p>
            <ButtonLink href="#updates" className="bg-gold-soft font-semibold hover:bg-[#edcf90]">Get pre-order updates</ButtonLink>
          </div>
          <FeaturedShelf priority />
        </Container>
      </section>

      <Container className="grid gap-10 py-14 lg:grid-cols-3 md:py-20">
        {featuredBooks.map((item) => (
          <article key={item.slug} className="flex flex-col items-start border-t border-gold pt-6">
            <p className="eyebrow text-[#79551b]">{item.theme}</p>
            <h2 className="my-4 text-4xl font-semibold">{item.slug === 'mission-first-development' || item.slug === 'the-maverick-imperative' ? (
              <Link href={`/${item.slug}`} className="underline decoration-gold decoration-1 underline-offset-4">{item.title}</Link>
            ) : item.title}</h2>
            <p className="font-semibold">By {item.author}</p>
            {item.subtitle && <p className="mt-3 font-serif text-2xl leading-tight italic">{item.subtitle}</p>}
            <p className="my-6">{item.description}</p>
            <Link href={`/publishing?book=${item.slug}#updates`} className="mt-auto font-semibold underline decoration-gold underline-offset-8">
              Notify me about this book<span className="sr-only">, {item.title}</span> →
            </Link>
          </article>
        ))}
      </Container>

      <section id="updates" className="scroll-mt-20 bg-secondary py-14 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="text-4xl font-semibold md:text-5xl">Hear when pre-orders open.</h2>
            <p className="mt-4">Select any of the three books. Signing up requests an email notification only. It won’t place an order.</p>
          </div>
          <BookUpdatesForm key={selected?.slug ?? 'all'} featured defaultBook={selected?.slug} />
        </Container>
      </section>

      <Container className="flex flex-wrap items-center justify-between gap-6 py-12">
        <Link href="/maverick-mark" className="font-semibold hover:underline">Meet Mark Gilbaugh →</Link>
        <Link href="/rebel-rob" className="font-semibold hover:underline">Meet Robert Bice →</Link>
        <Link href="/books" className="font-semibold hover:underline">Explore the original four-book series →</Link>
      </Container>
    </>
  )
}
