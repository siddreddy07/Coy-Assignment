"use client"

import { useEffect, useState } from "react"

import { EmptyState } from "@/components/discover/empty-state"
import { ProfileCard } from "@/components/discover/profile-card"
import { ProfileCardSkeleton } from "@/components/discover/profile-card-skeleton"
import { SwipeButtons } from "@/components/discover/swipe-buttons"
import { getFeed } from "@/lib/api"
import type { Profile } from "@/lib/types"

export function SwipeDeck() {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  // the button that was clicked, kept until the top card has moved away
  const [buttonAction, setButtonAction] = useState<"like" | "pass" | null>(null)
  // changing this number loads the feed again
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    getFeed()
      .then((feed) => setProfiles(feed))
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false))
  }, [attempt])

  function retry() {
    setIsLoading(true)
    setHasError(false)
    setAttempt(attempt + 1)
  }

  // removes the profile from the list, so the card under it is now on top.
  // This is only in memory for now, nothing is sent to the backend.
  function handleSwipe(profileId: number) {
    setProfiles((list) => list.filter((profile) => profile.id !== profileId))
    setButtonAction(null)
  }

  if (isLoading) {
    return <ProfileCardSkeleton />
  }

  if (hasError) {
    return (
      <EmptyState
        title="Something went wrong"
        message="We could not load profiles."
      >
        <button
          type="button"
          onClick={retry}
          className="mt-2 rounded-full border-2 border-ink bg-pink px-6 py-2 font-bold shadow-[3px_3px_0_var(--color-ink)] outline-none focus-visible:ring-3 focus-visible:ring-pink/50 active:translate-y-px"
        >
          Try again
        </button>
      </EmptyState>
    )
  }

  if (profiles.length === 0) {
    return (
      <div className="flex h-[60vh] w-full items-center justify-center">
        <EmptyState
          title="No profiles left"
          message="You have seen everyone for now. Check back later."
        />
      </div>
    )
  }

  // the last card is drawn last, so it is the one on top
  const topProfile = profiles[profiles.length - 1]

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 place-items-center">
        {profiles.map((profile) => (
          <div
            key={profile.id}
            className="w-full"
            style={{ gridRow: 1, gridColumn: 1 }}
          >
            <ProfileCard
              profile={profile}
              onSwipe={handleSwipe}
              buttonAction={profile.id === topProfile.id ? buttonAction : null}
            />
          </div>
        ))}
      </div>
      <SwipeButtons
        onDismiss={() => setButtonAction("pass")}
        onLike={() => setButtonAction("like")}
      />
    </div>
  )
}
