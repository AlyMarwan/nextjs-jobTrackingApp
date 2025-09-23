import ChartsContainer from "@/components/ChartsContainer"
import StatsContainer from "@/components/StatsContainer"
import { getChartsAction, getStatsAction } from "@/utils/actions"
import { dehydrate,HydrationBoundary, QueryClient } from "@tanstack/react-query"

async function statsPage() {
  const queryClient = new QueryClient()
  await queryClient.prefetchQuery({
    queryKey:['stats'],
    queryFn: () => getStatsAction()
  })
  await queryClient.prefetchQuery({
    queryKey:['charts'],
    queryFn: () => getChartsAction()
  })
  const stats = await getStatsAction()
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <StatsContainer/>
      <ChartsContainer/>
    </HydrationBoundary>
  )
}

export default statsPage