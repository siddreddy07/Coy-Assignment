// A copy of the profile card with blank blocks, shown while the feed is loading.
// Its size and colours match profile-card.tsx so the page does not jump.
export function ProfileCardSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading profiles...</span>

      <div
        aria-hidden="true"
        className="relative mx-auto aspect-4/5 max-h-[calc(100svh-18rem)] min-h-72 w-full max-w-80 animate-pulse overflow-hidden rounded-3xl border-2 border-ink bg-lilac shadow-[4px_4px_0_var(--color-ink)] motion-reduce:animate-none"
      >
        {/* the same dark fade as the real card */}
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/75 to-transparent p-4 pt-16">
          {/* name and age */}
          <div className="h-6 w-32 rounded-full bg-white/80" />
          {/* city */}
          <div className="mt-3 h-3.5 w-20 rounded-full bg-white/50" />
          {/* bio */}
          <div className="mt-3 h-3.5 w-3/4 rounded-full bg-white/50" />
          {/* interests, in the chip colours of the real card */}
          <div className="mt-3.5 flex gap-1.5">
            <div className="h-5 w-14 rounded-full bg-lilac" />
            <div className="h-5 w-14 rounded-full bg-peach" />
            <div className="h-5 w-20 rounded-full bg-blush" />
          </div>
        </div>
      </div>
    </div>
  )
}
