'use client'
import { useSearchParams } from "next/navigation"
import { getAllJobsAction } from "@/utils/actions"
import { useQuery } from "@tanstack/react-query"
import JobCard from "./JobCard";

function JobsList() {
  const searchParams = useSearchParams()
  const search = searchParams.get('search') || '';
  const jobStatus = searchParams.get('jobStatus') || 'all';
  const pageNumber = Number(searchParams.get('page')) || 1;
  const {data, isPending} = useQuery({
    queryKey: ['jobs', search?? '', jobStatus, pageNumber],
    queryFn: ()=> getAllJobsAction({search,jobStatus,page:pageNumber}),
  })
  const jobs = data?.jobs || []
  if(isPending) return <h2>Please wait...</h2>
  if(jobs.length < 1) return <h2>No jobs found</h2>
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {jobs.map((job)=>{
        return <JobCard key={job.id} job={job} />
      })}
    </div>
  )
}
export default JobsList