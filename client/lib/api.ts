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
