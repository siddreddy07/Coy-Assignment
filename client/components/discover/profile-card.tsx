import { MapPin } from "lucide-react"
import { motion } from "motion/react"
import Image from "next/image"

import type { Profile } from "@/lib/types"

const chipColours = ["bg-lilac", "bg-peach", "bg-blush"]

// the card lists this many interests, the rest are counted as "+2"
const maxInterests = 3

export function ProfileCard({ profile }: { profile: Profile }) {
  const shownInterests = profile.interests.slice(0, maxInterests)
  const hiddenCount = profile.interests.length - shownInterests.length

  return (
    <motion.article
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      className="relative mx-auto aspect-4/5 max-h-[calc(100svh-18rem)] min-h-72 w-full max-w-80 overflow-hidden rounded-3xl border-2 border-ink bg-lilac shadow-[4px_4px_0_var(--color-ink)]"
    >
      {/* the photo covers the whole card */}
      <Image
        src={profile.photo}
        alt={`Photo of ${profile.name}`}
        width={400}
        height={500}
        loading="eager"
        unoptimized
        // stops the browser dragging the photo on its own, so the card moves
        draggable={false}
        className="absolute inset-0 size-full object-cover object-top"
      />

      {/* details sit on the photo, over a dark fade so they stay readable */}
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/75 to-transparent p-4 pt-16 text-white">
        <h2 className="text-2xl font-bold">
          {profile.name}, {profile.age}
        </h2>
        <p className="mt-0.5 flex items-center gap-1 text-sm">
          <MapPin className="size-4" aria-hidden="true" />
          {profile.city}
        </p>
        <p className="mt-1.5 line-clamp-2 text-sm">{profile.bio}</p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5 text-ink">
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
    </motion.article>
  )
}
