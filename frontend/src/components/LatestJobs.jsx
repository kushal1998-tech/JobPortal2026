
import React from 'react'
import LatestJobCard from './LatestJobCard'
import { useSelector } from 'react-redux'

const LatestJobs = () => {
    const { jobs = [] } = useSelector(store => store.job)

   

    return (
        <div className='max-w-7xl mx-auto my-20'>

            <h1 className='text-4xl font-bold text-[#8c22d2ab]'>
                <span className='text-[#d91591ab]'>Latest And </span>
                Top Jobs Opening
            </h1>

            <div className='grid grid-cols-3 gap-4 my-5'>
                {
                    Array.isArray(jobs) && jobs.length > 0
                        ? jobs.slice(0, 6).map((job) => (
                            <LatestJobCard key={job._id} job={job} />
                        ))
                        : <span>No jobs available</span>
                }
            </div>

        </div>
    )
}

export default LatestJobs

