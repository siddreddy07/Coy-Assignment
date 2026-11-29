import { MapPin } from "lucide-react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"
import Image from "next/image"
import { useEffect, useState } from "react"

import type { Profile } from "@/lib/types"

const chipColours = ["bg-lilac", "bg-peach", "bg-blush"]

// the card lists this many interests, the rest are counted as "+2"
const maxInterests = 3

// how far the card must move to count as a swipe
const swipeDistance = 40

type ProfileCardProps = {
  profile: Profile
  onSwipe: (profileId: number, action: "like" | "pass") => void
  // set when a button was clicked for this card
  buttonAction: "like" | "pass" | null
}

export function ProfileCard({
  profile,
  onSwipe,
  buttonAction,
}: ProfileCardProps) {
  const shownInterests = profile.interests.slice(0, maxInterests)
  const hiddenCount = profile.interests.length - shownInterests.length

  const x = useMotionValue(0)

  const opacity = useTransform(x,[-300,0,300],[0,1,0])
  const rotate = useTransform(x,[-300,300],[-18,18])

  // which way the card is being dragged, once it has moved far enough
  const [dragSide, setDragSide] = useState<"left" | "right" | null>(null)

  // set when a drag went far enough, so the card can fly away
  const [dragAction, setDragAction] = useState<"like" | "pass" | null>(null)
  // the swipe that is happening, from a button or from a drag
  const action = buttonAction ?? dragAction

  function handleDrag() {
    if (Math.abs(x.get()) > swipeDistance) {
      setDragSide(x.get() > 0 ? "right" : "left")
    } else {
      setDragSide(null)
    }
  }

  function handleDragEnd() {
    setDragSide(null)

    // right is a like, left is a pass, a small drag does nothing
    if (Math.abs(x.get()) > swipeDistance) {
      setDragAction(x.get() > 0 ? "like" : "pass")
    }
  }

  // slides the card off the screen, then moves on to the next one
  useEffect(() => {
    if (!action) {
      return
    }

    const animation = animate(x, action === "like" ? 300 : -300, {
      duration: 0.35,
      ease: "easeOut",
      onComplete: () => onSwipe(profile.id, action),
    })

    return () => animation.stop()
  }, [action, onSwipe, profile.id, x])

  // the colour to show, from either a swipe in progress or a drag
  let colourSide = dragSide

  if (action) {
    colourSide = action === "like" ? "right" : "left"
  }

  return (
    <motion.article
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      // how closely the card follows the finger (1 is exactly)
      dragElastic={0.8}
      style={{ x, opacity, rotate }}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      className="relative hover:cursor-grab active:cursor-grabbing mx-auto aspect-4/5 max-h-[calc(100svh-18rem)] min-h-72 w-full max-w-80 overflow-hidden rounded-3xl border-2 border-ink bg-lilac shadow-[4px_4px_0_var(--color-ink)]"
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

      {/* green on the right (like), red on the left (dismiss) */}
      {colourSide && (
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 transition-all animate-accordion-down ease-in-out duration-150 bg-linear-to-t to-transparent ${
            colourSide === "right" ? "from-green-500/80" : "from-red-500/80"
          }`}
        />
      )}
    </motion.article>
  )
}
