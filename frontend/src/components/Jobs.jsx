
import React, { useState, useEffect } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './Job'
import { useSelector } from 'react-redux'
import {motion} from 'framer-motion'

const Jobs = () => {

    const { jobs, searchQuery } = useSelector(store => store.job)

    const [filteredJobs, setFilteredJobs] = useState(jobs)

    useEffect(() => {

        if (searchQuery) {
            const filteredJobs = jobs.filter((job) => {
                return (
                    job.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    job.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    job.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    String(job.salary ?? job.sallary ?? '').toLowerCase().includes(searchQuery.toLowerCase())
                )
            })

            setFilteredJobs(filteredJobs)

        } else {
            setFilteredJobs(jobs)
        }

    }, [jobs, searchQuery])

    return (
        <div>
            <Navbar />

            <div className='max-w-7xl mx-auto mt-5'>
                <div className='flex gap-5'>

                    <div className='w-[20%]'>
                        <FilterCard />
                    </div>

                    {
                        filteredJobs.length <= 0 ?
                            <span>Job Not Found</span> :
                            (
                                <div className='flex-1 h-[88vh] overflow-y-auto pb-5'>
                                    <div className='grid grid-cols-3 gap-4'>

                                        {
                                            filteredJobs.map((job) => (
                                                <motion.div 
                                                initial={{ opacity: 0, x: 100 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -100 }}
                                                transition={{ duration: 0.5 }}
                                                key={job._id}>
                                                    <Job job={job} />
                                                </motion.div>
                                            ))
                                        }

                                    </div>
                                </div>
                            )
                    }

                </div>
            </div>
        </div>
    )
}

export default Jobs
