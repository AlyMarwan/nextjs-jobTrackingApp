import CreateJobForm from "@/components/CreateJobForm"
import {dehydrate, HydrationBoundary, QueryClient} from '@tanstack/react-query';

function addJobPage() {
  const queryClient = new QueryClient()
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CreateJobForm/>
    </HydrationBoundary>
  )
}

export default addJobPage