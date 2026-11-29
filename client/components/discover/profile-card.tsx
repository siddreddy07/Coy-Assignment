import { MapPin } from "lucide-react"
import Image from "next/image"

import type { Profile } from "@/lib/types"

const chipColours = ["bg-lilac", "bg-peach", "bg-blush"]

// the card lists this many interests, the rest are counted as "+2"
const maxInterests = 3

export function ProfileCard({ profile }: { profile: Profile }) {
  const shownInterests = profile.interests.slice(0, maxInterests)
  const hiddenCount = profile.interests.length - shownInterests.length

  return (
    <article className="mx-auto w-full max-w-80 overflow-hidden rounded-3xl border-2 border-ink bg-background shadow-[4px_4px_0_var(--color-ink)]">
      <Image
        src={profile.photo}
        alt={`Photo of ${profile.name}`}
        width={400}
        height={500}
        loading="eager"
        unoptimized
        className="h-[32svh] max-h-72 min-h-44 w-full border-b-2 border-ink bg-lilac object-cover"
      />

      <div className="p-3.5">
        <h2 className="text-xl font-bold">
          {profile.name}, {profile.age}
        </h2>
        <p className="mt-1 flex items-center gap-1 text-sm text-grey">
          <MapPin className="size-4" aria-hidden="true" />
          {profile.city}
        </p>
        <p className="mt-2 text-sm">{profile.bio}</p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {shownInterests.map((interest, index) => (
            <li
              key={interest}
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${chipColours[index % chipColours.length]}`}
            >
              {interest}
            </li>
          ))}
          {hiddenCount > 0 && (
            <li className="rounded-full bg-line px-2.5 py-0.5 text-xs font-semibold">
              +{hiddenCount}
            </li>
          )}
        </ul>
      </div>
    </article>
  )
}
