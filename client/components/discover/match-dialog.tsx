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

const circleStyle =
  "flex size-28 items-center justify-center overflow-hidden rounded-full border-2 border-ink"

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
    <DialogClose className="flex-1 cursor-pointer rounded-full bg-ink py-3 text-base font-bold text-background tabular-nums outline-none focus-visible:ring-3 focus-visible:ring-background active:translate-y-px">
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
        className="top-0 left-0 h-svh w-full max-w-none translate-x-0 translate-y-0 content-center justify-items-center gap-0 overflow-x-hidden overflow-y-auto rounded-none bg-pink p-6 text-center text-ink ring-0 sm:max-w-none"
      >
        {profile && (
          // turns movement off for people who ask their device for less motion
          <MotionConfig reducedMotion="user">
            {/* you and your match, joined by a heart */}
            <div className="relative flex justify-center">
              <motion.div
                initial={{ x: -120, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
                className={`${circleStyle} bg-blush`}
              >
                <UserRound className="size-14" aria-hidden="true" />
              </motion.div>

              <motion.div
                initial={{ x: 120, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
                className={`${circleStyle} -ml-3 bg-sky`}
              >
                <Image
                  src={profile.photo}
                  alt={`Photo of ${profile.name}`}
                  width={112}
                  height={112}
                  unoptimized
                  className="size-full object-cover object-top"
                />
              </motion.div>

              {/* placed where the two circles meet */}
              <div
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.35, type: "spring", bounce: 0.6 }}
                  className="flex size-10 items-center justify-center rounded-full border-2 border-ink bg-pink"
                >
                  <Heart className="size-5 fill-blush text-blush" />
                </motion.div>
              </div>
            </div>

            <DialogTitle className="mt-8 text-5xl font-extrabold tracking-tight">
              It&apos;s a match!
            </DialogTitle>

            <DialogDescription className="mt-4 text-base font-medium text-ink sm:text-xl">
              You and {profile.name} added each other.
            </DialogDescription>

            <div className="mt-7 flex w-full max-w-90 items-center gap-3">
              {/* the key restarts the countdown for each new match */}
              <KeepSwipingButton key={profile.id} onClose={onClose} />
              {/* only a label for now, there is no chat to open */}
              <span
                aria-hidden="true"
                className="flex items-center gap-2 rounded-full border-2 border-ink bg-background px-5 py-2.5"
              >
                <MessageCircle className="size-5" />
                {/* the Coy logo from the Discover page */}
                <span className="text-xl leading-6 font-extrabold tracking-tight">
                  coy
                  <span className="ml-0.5 inline-block size-1.5 rounded-full bg-pink" />
                </span>
              </span>
            </div>
          </MotionConfig>
        )}
      </DialogContent>
    </Dialog>
  )
}
