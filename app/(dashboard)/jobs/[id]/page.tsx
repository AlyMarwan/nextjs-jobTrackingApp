import EditJobForm from "@/components/EditJobForm"
import { getSingleJobAction } from "@/utils/actions"
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query"
async function SingleJob(props: { params: Promise<{ id: string }> }) {
  const {id} = await props.params;
  const queryClient = new QueryClient()
  await queryClient.prefetchQuery({
    queryKey:['job',id],
    queryFn: () => getSingleJobAction(id)
  })
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <EditJobForm jobId={id}/>
    </HydrationBoundary>
  )
}
export default SingleJob