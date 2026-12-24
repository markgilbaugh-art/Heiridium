import Image from 'next/image'
import Link from 'next/link'
import { featuredBooks } from '@/lib/content/featured-books'

export function FeaturedShelf({ priority = false }: { priority?: boolean }) {
  return (
    <div className="grid grid-cols-3 items-end gap-2 sm:gap-4">
      {featuredBooks.map((book) => (
        <Link key={book.slug} href={book.slug === 'rebel-rob-hr' ? `/publishing?book=${book.slug}#updates` : `/${book.slug}`}
          aria-label={`${book.slug === 'rebel-rob-hr' ? 'Get pre-order updates for' : 'Explore'} ${book.title} by ${book.author}`}
          className="drop-shadow-xl motion-safe:transition-transform motion-safe:hover:-translate-y-2">
          <Image src={book.cover} alt={`${book.title} by ${book.author}`} width={320} height={480}
            priority={priority} className="w-full"
            style={{ clipPath: 'polygon(2.2% 3%, 12% 1%, 97.7% 4.5%, 97.7% 93.4%, 12% 98%, 2.2% 96%)' }} />
        </Link>
      ))}
    </div>
  )
}
