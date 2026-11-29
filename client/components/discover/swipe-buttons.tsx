import { Check, X } from "lucide-react"

const baseStyle =
  "flex size-14 items-center justify-center rounded-full border-2 border-ink shadow-[3px_3px_0_var(--color-ink)] outline-none focus-visible:ring-3 focus-visible:ring-pink/50 active:translate-y-px"

// shown on desktop only, phones and tablets swipe the card instead
type SwipeButtonsProps = {
  onDismiss: () => void
  onLike: () => void
}

export function SwipeButtons({ onDismiss, onLike }: SwipeButtonsProps) {
  return (
    <div className="hidden justify-center gap-6 lg:flex">
      <button
        type="button"
        aria-label="Dismiss"
        onClick={onDismiss}
        className={`${baseStyle} cursor-pointer bg-background`}
      >
        <X className="size-7" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Like"
        onClick={onLike}
        className={`${baseStyle} cursor-pointer bg-pink`}
      >
        <Check className="size-7" aria-hidden="true" />
      </button>
    </div>
  )
}
