'use client'

import { useState, type ReactNode } from 'react'

type Guide = { slug: string; searchText: string; card: ReactNode }

const batch = 6

export function GuideLibrary({ guides }: { guides: Guide[] }) {
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(batch)
  const terms = query.toLowerCase().trim().split(/\s+/)
  const matches = guides.filter(({ searchText }) => terms.every((word) => searchText.includes(word)))

  return (
    <>
      <label className="mt-8 block font-medium" htmlFor="guide-search">Search published guides</label>
      <div className="mt-2 flex items-center gap-4">
        <input
          id="guide-search"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setLimit(batch)
          }}
          placeholder="Try cash flow or hiring"
          className="min-w-0 flex-1 border border-gold bg-card px-4 py-3 text-base md:max-w-xl"
        />
        {query && (
          <button type="button" className="cursor-pointer underline underline-offset-4" onClick={() => {
            setQuery('')
            setLimit(batch)
          }}>Clear</button>
        )}
      </div>
      <p role="status" className="my-5 text-sm text-muted-foreground">
        {matches.length
          ? `Showing ${Math.min(matches.length, limit)} of ${matches.length} ${matches.length === 1 ? 'guide' : 'guides'}, newest first.`
          : 'No matching guides. Try fewer words or browse by industry below.'}
      </p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {matches.slice(0, limit).map(({ slug, card }) => <div key={slug}>{card}</div>)}
      </div>
      {matches.length > limit && (
        <button type="button" className="mt-8 cursor-pointer bg-ink px-6 py-3 font-medium text-ivory hover:bg-graphite"
          onClick={() => setLimit(limit + batch)}>Show more guides</button>
      )}
    </>
  )
}
