'use server'

import { auth } from "@clerk/nextjs";
import prisma from "./db";
import { Job, Prisma } from "@prisma/client";
import dayjs from 'dayjs';
import { redirect } from "next/navigation";
import { createAndEditJobSchema, CreateAndEditJobType, JobType } from "./types";
import jobsPage from "@/app/(dashboard)/jobs/page";

async function authenticateAndRedirect():Promise<string>{
  const {userId} = await auth();
  if (!userId){
    redirect('/');
  }
  return userId;
}


export async function createJobAction(values:CreateAndEditJobType):Promise<JobType | null>{
  const userId = await authenticateAndRedirect()
  try{
    createAndEditJobSchema.parse(values)
    const job: JobType = await prisma.job.create({
      data:{
        ... values,
        clerkId: userId,
      }
    })
    return job
  }catch(error){
    console.log(error)
    return null
  }
}
type getAllJobsActionTypes={
  search?: string,
  JobStatus?: string,
  page?:number,
  limit?:number,
}

export async function getAllJobsAction({search,JobStatus,page=1,limit=10}:getAllJobsActionTypes):Promise<{
  jobs: JobType[];
  count: number;
  page: number;
  totalPages: number;
}>{
  const userId = await authenticateAndRedirect()
  try{
    let whereClause: Prisma.JobWhereInput = {
      clerkId: userId,
    }
    if(search){
      whereClause={
        ...whereClause,
        OR: [
          {
            position:{
              contains:search,
            }
          },
          {
            company:{
              contains:search,
            }
          }
        ]
      }
    }
    if(JobStatus && JobStatus!=='all'){
      whereClause = {
        ...whereClause,
        status:JobStatus
      }
    }
    const jobs:JobType[] = await prisma.job.findMany({
      where: whereClause,
      orderBy:{
        createdAt: 'desc'
      },
    })
    return {jobs ,count: 0, page:1, totalPages: 0};
  }catch(error){
    console.error(error);
    return { jobs: [], count: 0, page: 1, totalPages: 0 }
  }
}