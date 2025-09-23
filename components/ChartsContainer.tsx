'use client'
import {
  BarChart, 
  ResponsiveContainer, 
  CartesianGrid, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Bar
  } from 'recharts'
  import { useQuery } from '@tanstack/react-query'
import { getChartsAction } from '@/utils/actions'


function ChartsContainer() {
  const {data, isPending} = useQuery({
    queryKey:['charts'],
    queryFn:() => getChartsAction()
  })

  if(isPending){
    <h2>loading...</h2>
  }
  if(!data){
    return null
  }else{
    return(
      <section className='mt-16'>
        <h1 className='text-4xl font-semibold text-center'>Charts</h1>
        <ResponsiveContainer width={'100%'} height={300}>
          <BarChart data={data} margin={{top:50}}>
            <CartesianGrid strokeDasharray='3 3'/>
            <XAxis dataKey='Date'/>
            <YAxis allowDecimals={false}/>
            <Tooltip/>
            <Bar dataKey='count' fill='#2563eb' barSize={75}/>
          </BarChart>
        </ResponsiveContainer>
      </section>
    )
  }
  
}
export default ChartsContainer