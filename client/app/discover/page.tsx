import { MatchesList } from "@/components/discover/matches-list"
import { SwipeDeck } from "@/components/discover/swipe-deck"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// the Coy look for one tab button
const tabStyle =
  "cursor-pointer rounded-full px-3.5 font-bold text-grey data-active:bg-pink data-active:text-ink"

export default function DiscoverPage() {
  return (
    <>
      <p className="text-3xl font-extrabold tracking-tight">
        coy
        <span className="ml-0.5 inline-block size-2.5 rounded-full bg-pink" />
      </p>

      <Tabs defaultValue="swipe" className="mt-5 gap-4">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">Discover</h1>
          <TabsList className="rounded-full border-2 border-ink bg-background group-data-horizontal/tabs:h-10">
            <TabsTrigger value="swipe" className={tabStyle}>
              Swipe
            </TabsTrigger>
            <TabsTrigger value="matches" className={tabStyle}>
              Matches
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="swipe" className="text-base">
          <SwipeDeck />
        </TabsContent>
        <TabsContent value="matches" className="text-base">
          <MatchesList />
        </TabsContent>
      </Tabs>
    </>
  )
}
