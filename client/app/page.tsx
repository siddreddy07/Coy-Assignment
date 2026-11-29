import Link from "next/link"

// the three steps shown under the headline, each with its own circle colour
const steps = [
  { text: "Swipe through profiles", colour: "bg-lilac" },
  { text: "Like the ones you're into", colour: "bg-peach" },
  { text: "They like you too → Match", colour: "bg-blush" },
]

// The Home tab is only a placeholder that leads to Discover
export default function HomePage() {
  return (
    <>
      <p className="text-3xl font-extrabold tracking-tight">
        coy
        <span className="ml-0.5 inline-block size-2.5 rounded-full bg-pink" />
      </p>

      <section className="mt-5 overflow-hidden rounded-3xl border-2 border-ink shadow-[4px_4px_0_var(--color-ink)]">
        <div className="border-b-2 border-ink bg-lilac p-5">
          <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-balance">
            Find someone who likes you back{" "}
            {/* the two dots from the Coy design */}
            <span aria-hidden="true" className="inline-flex gap-1">
              <span className="size-4 rounded-full border-2 border-ink bg-pink" />
              <span className="size-4 rounded-full border-2 border-ink bg-pink" />
            </span>
          </h1>
        </div>

        <div className="p-5">
          <ol className="flex flex-col gap-3">
            {steps.map((step, index) => (
              <li key={step.text} className="flex items-center gap-3">
                <span
                  className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${step.colour}`}
                >
                  {index + 1}
                </span>
                <span className="font-semibold">{step.text}</span>
              </li>
            ))}
          </ol>

          <Link
            href="/discover"
            className="mt-5 block rounded-full border-2 border-ink bg-pink py-3 text-center font-bold shadow-[3px_3px_0_var(--color-ink)] outline-none focus-visible:ring-3 focus-visible:ring-pink/50 active:translate-y-px"
          >
            Start swiping
          </Link>
        </div>
      </section>

      {/* pushed to the bottom of the screen, above the tab bar */}
      <p className="mt-auto pt-8 text-center text-sm font-semibold text-grey">
        Assignment ~ Siddharth Reddy
      </p>
    </>
  )
}
