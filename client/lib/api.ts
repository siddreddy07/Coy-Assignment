import type { Profile } from "@/lib/types"

// profiles the user has not swiped on yet
export async function getFeed() {
  const response = await fetch("/api/feed")

  if (!response.ok) {
    throw new Error("Could not load profiles")
  }

  const data: { profiles: Profile[] } = await response.json()
  return data.profiles
}

export type SwipeResult = {
  matched: boolean
  // filled only when it is a match
  profile: Profile | null
}

// saves a like or pass and tells whether it made a match
export async function sendSwipe(
  profileId: number,
  action: "like" | "pass"
): Promise<SwipeResult> {
  const response = await fetch("/api/swipe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ profileId, action }),
  })

  // 409 means it was already saved earlier, so there is nothing more to do
  if (response.status === 409) {
    return { matched: false, profile: null }
  }

  if (!response.ok) {
    throw new Error("Could not save the swipe")
  }

  return response.json()
}

// profiles where both sides liked each other, newest first
export async function getMatches() {
  const response = await fetch("/api/matches")

  if (!response.ok) {
    throw new Error("Could not load matches")
  }

  const data: { matches: Profile[] } = await response.json()
  return data.matches
}
