"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

import { EmptyState } from "@/components/discover/empty-state"
import { getMatches } from "@/lib/api"
import type { Profile } from "@/lib/types"

export function MatchesList() {
  const [matches, setMatches] = useState<Profile[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  // changing this number loads the matches again
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    getMatches()
      .then((list) => setMatches(list))
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false))
  }, [attempt])

  function retry() {
    setIsLoading(true)
    setHasError(false)
    setAttempt(attempt + 1)
  }

  if (isLoading) {
    return (
      <div role="status">
        <span className="sr-only">Loading matches...</span>
        {[1, 2, 3].map((row) => (
          <div
            key={row}
            aria-hidden="true"
            className="flex animate-pulse items-center gap-4 border-b border-line py-3 motion-reduce:animate-none"
          >
            <div className="size-14 rounded-full bg-lilac" />
            <div className="flex flex-col gap-2">
              <div className="h-4 w-28 rounded-full bg-line" />
              <div className="h-3 w-20 rounded-full bg-line" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (hasError) {
    return (
      <EmptyState
        title="Something went wrong"
        message="We could not load your matches."
      >
        <button
          type="button"
          onClick={retry}
          className="mt-2 cursor-pointer rounded-full border-2 border-ink bg-pink px-6 py-2 font-bold shadow-[3px_3px_0_var(--color-ink)] outline-none focus-visible:ring-3 focus-visible:ring-pink/50 active:translate-y-px"
        >
          Try again
        </button>
      </EmptyState>
    )
  }

  if (matches.length === 0) {
    return (
      <EmptyState
        title="No matches yet"
        message="When someone you like likes you back, they will show up here."
      />
    )
  }

  return (
    <ul>
      {matches.map((profile) => (
        <li
          key={profile.id}
          className="flex items-center gap-4 border-b border-line py-3"
        >
          <Image
            src={profile.photo}
            alt={`Photo of ${profile.name}`}
            width={56}
            height={56}
            unoptimized
            className="size-14 shrink-0 rounded-full border-2 border-ink bg-lilac object-cover object-top"
          />
          <div>
            <p className="font-bold">
              {profile.name}, {profile.age}
            </p>
            <p className="text-sm text-grey">{profile.city}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
