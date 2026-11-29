"use client"

import { Heart, MessageCircle, UserRound } from "lucide-react"
import { motion, MotionConfig } from "motion/react"
import Image from "next/image"
import { useEffect, useState } from "react"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Profile } from "@/lib/types"

// where each little dot flies to, measured from the heart
const dots = [
  { x: -150, y: -70, colour: "bg-pink" },
  { x: -90, y: -120, colour: "bg-peach" },
  { x: 0, y: -140, colour: "bg-pink" },
  { x: 100, y: -115, colour: "bg-blush" },
  { x: 150, y: -60, colour: "bg-pink" },
  { x: -140, y: 70, colour: "bg-blush" },
  { x: 145, y: 75, colour: "bg-peach" },
]

const avatarStyle =
  "flex size-32 items-center justify-center overflow-hidden rounded-full border-2 border-ink shadow-[4px_4px_0_var(--color-ink)] sm:size-36"

// seconds before the match screen closes on its own
const closeAfterSeconds = 15

// counts down every second, then goes back to swiping
function KeepSwipingButton({ onClose }: { onClose: () => void }) {
  const [secondsLeft, setSecondsLeft] = useState(closeAfterSeconds)

  useEffect(() => {
    if (secondsLeft === 0) {
      onClose()
      return
    }

    const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000)
    return () => clearTimeout(timer)
  }, [secondsLeft, onClose])

  return (
    <DialogClose className="flex-1 cursor-pointer rounded-full border-2 border-ink bg-pink px-6 py-3 text-base font-bold tabular-nums shadow-[3px_3px_0_var(--color-ink)] outline-none focus-visible:ring-3 focus-visible:ring-pink/50 active:translate-y-px">
      Keep swiping ({secondsLeft}s)
    </DialogClose>
  )
}

type MatchDialogProps = {
  // the person you matched with, or null when there is no match to show
  profile: Profile | null
  onClose: () => void
}

export function MatchDialog({ profile, onClose }: MatchDialogProps) {
  return (
    <Dialog open={profile !== null} onOpenChange={(open) => !open && onClose()}>
      {/* these classes remove the usual box and fill the whole screen */}
      <DialogContent
        showCloseButton={false}
        className="top-0 left-0 h-svh w-full max-w-none translate-x-0 translate-y-0 content-center justify-items-center gap-8 overflow-hidden rounded-none bg-lilac p-6 text-center text-ink ring-0 sm:max-w-none"
      >
        {profile && (
          // turns movement off for people who ask their device for less motion
          <MotionConfig reducedMotion="user">
            <DialogTitle className="flex items-center gap-2 text-4xl font-extrabold tracking-tight">
              It&apos;s a match!
              {/* the two dots from the Coy home screen */}
              <span aria-hidden="true" className="flex gap-1">
                <span className="size-4 rounded-full border-2 border-ink bg-pink" />
                <span className="size-4 rounded-full border-2 border-ink bg-pink" />
              </span>
            </DialogTitle>

            <div className="relative flex justify-center">
              <motion.div
                initial={{ x: -120, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
                className="flex flex-col items-center gap-3"
              >
                <div className={`${avatarStyle} bg-peach`}>
                  <UserRound className="size-16" aria-hidden="true" />
                </div>
                <p className="text-lg font-bold">You</p>
              </motion.div>

              <motion.div
                initial={{ x: 120, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
                className="-ml-4 flex flex-col items-center gap-3"
              >
                <div className={`${avatarStyle} bg-blush`}>
                  <Image
                    src={profile.photo}
                    alt={`Photo of ${profile.name}`}
                    width={144}
                    height={144}
                    unoptimized
                    className="size-full object-cover object-top"
                  />
                </div>
                <p className="text-lg font-bold">{profile.name}</p>
              </motion.div>

              {/* heart and dots, placed where the two circles meet */}
              <div
                aria-hidden="true"
                className="absolute top-16 left-1/2 -translate-x-1/2 -translate-y-1/2 sm:top-18"
              >
                {dots.map((dot) => (
                  <motion.span
                    key={`${dot.x},${dot.y}`}
                    initial={{ x: 0, y: 0, opacity: 1 }}
                    animate={{ x: dot.x, y: dot.y, opacity: 0 }}
                    transition={{ delay: 0.4, duration: 0.9, ease: "easeOut" }}
                    className={`absolute top-5 left-5 size-3.5 rounded-full border-2 border-ink ${dot.colour}`}
                  />
                ))}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.35, type: "spring", bounce: 0.6 }}
                  className="relative flex size-14 items-center justify-center rounded-full border-2 border-ink bg-pink shadow-[2px_2px_0_var(--color-ink)]"
                >
                  <Heart className="size-7 fill-white" />
                </motion.div>
              </div>
            </div>

            <DialogDescription className="text-base text-ink">
              You and {profile.name} like each other.
            </DialogDescription>

            <div className="flex w-full max-w-80 items-center gap-3">
              {/* the key restarts the countdown for each new match */}
              <KeepSwipingButton key={profile.id} onClose={onClose} />
              {/* only an icon for now, there is no chat to open */}
              <span
                aria-hidden="true"
                className="flex size-13 items-center justify-center rounded-full border-2 border-ink bg-background shadow-[3px_3px_0_var(--color-ink)]"
              >
                <MessageCircle className="size-6" />
              </span>
            </div>
          </MotionConfig>
        )}
      </DialogContent>
    </Dialog>
  )
}
