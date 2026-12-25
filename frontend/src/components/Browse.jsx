
import React, { useEffect } from 'react'
import Navbar from './shared/Navbar'
import Job from './Job'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchQuery } from '../reduxsetup/jobSlice'
import useGetAllJobs from '../hooks/useGetAllJobs'

const Browse = () => {
    useGetAllJobs() // Custom hook to fetch jobs based on search query
    const {jobs, searchQuery } = useSelector(store => store.job);
    const dispatch=useDispatch()

   // use effect for clearing the search query when the component unmounts
    useEffect(()=>{
        return ()=>{
            dispatch(setSearchQuery(""))
        }


    },[])

    

    return (
        <div>
            <Navbar />

            <div className='max-w-7xl mx-auto my-10'>
                <h1 className='font-bold text-xl my-10'>
                    Search Result ({jobs.length})
                </h1>

                <div className='grid grid-cols-4 gap-5'>
                    {
                        jobs.map((job)=>{
                            return <Job key={job._id} job={job} />
                        })
                    }

                  

                </div>
            </div>
        </div>
    )
}

export default Browse
