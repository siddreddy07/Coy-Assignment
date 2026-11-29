import { SwipeDeck } from "@/components/discover/swipe-deck"

export default function DiscoverPage() {
  return (
    <>
      <p className="text-3xl font-extrabold tracking-tight">
        coy
        <span className="ml-0.5 inline-block size-2.5 rounded-full bg-pink" />
      </p>
      <h1 className="mt-5 mb-4 text-2xl font-bold">Discover</h1>
      <SwipeDeck />
    </>
  )
}
