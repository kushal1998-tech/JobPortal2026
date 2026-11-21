
import React, { useEffect, useState } from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { Api_Application_End_Point, Api_Job_End_Point } from '../utils/constant'
import { setSingleJob } from '../reduxsetup/jobSlice'
import { useSelector, useDispatch } from 'react-redux'
import { toast } from 'sonner'

const JobDescription = () => {

    const params = useParams()
    const jobId = params.id
    const dispatch = useDispatch()

    const { singleJob } = useSelector(store => store.job)
    const { user } = useSelector(store => store.auth)

    const [isApplied, setIsApplied] = useState(false)

    const applyHandler = async () => {
        try {
            const res = await axios.get(`${Api_Application_End_Point}/apply/${jobId}`, {
                withCredentials: true
            })

            if (res.data.success) {
                toast.success(res.data.message)
                setIsApplied(true)

                const jobRes = await axios.get(`${Api_Job_End_Point}/getJob/${jobId}`, {
                    withCredentials: true
                })

                if (jobRes.data.success) {
                    dispatch(setSingleJob(jobRes.data.job))
                }
            }

        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message)
        }
    }

    useEffect(() => {
        const fetchSingleJobs = async () => {
            try {
                const res = await axios.get(`${Api_Job_End_Point}/getJob/${jobId}`, {
                    withCredentials: true
                })

                if (res.data.success) {
                    dispatch(setSingleJob(res.data.job))

                    setIsApplied(res.data.job.applications.some(application =>
                        application.applicant?._id?.toString() === user?._id?.toString() ||
                        application.applicant?.toString() === user?._id?.toString()
                    ))
                }

            } catch (error) {
                console.log(error)
            }
        }

        fetchSingleJobs()
    }, [jobId, dispatch, user])

    return (
        <div className='max-w-7xl mx-auto my-10'>

            <div className='flex items-center justify-between'>
                <div>
                    <h1 className='font-bold text-xl'>{singleJob?.title}</h1>
                    <div className='flex items-center gap-2 mt-4'>
                        <Badge>{singleJob?.position} Positions</Badge>
                        <Badge>{singleJob?.jobType}</Badge>
                        <Badge>{singleJob?.salary} LPA</Badge>
                    </div>
                </div>

                <Button
                    onClick={applyHandler}
                    disabled={isApplied || !singleJob}
                    className={`rounded-lg ${isApplied ? 'bg-[#223ea4]' : 'bg-[#c12099] hover:bg-[#1b83b4]'}`}
                >
                    {isApplied ? 'Already Applied' : 'Apply Now'}
                </Button>
            </div>

            <h1 className='border-b-2 border-b-gray-300 font-medium py-4'>
                Job Description
            </h1>

            <div className='my-4'>
                <h1 className='font-bold my-1'>
                    Role: <span className='pl-4 font-normal'>{singleJob?.title}</span>
                </h1>

                <h1 className='font-bold my-1'>
                    Location: <span className='pl-4 font-normal'>{singleJob?.location}</span>
                </h1>

                <h1 className='font-bold my-1'>
                    Description: <span className='pl-4 font-normal'>{singleJob?.description}</span>
                </h1>

                <h1 className='font-bold my-1'>
                    Experience: <span className='pl-4 font-normal'>{singleJob?.experience}</span>
                </h1>

                <h1 className='font-bold my-1'>
                    Salary: <span className='pl-4 font-normal'>{singleJob?.salary} LPA</span>
                </h1>

                <h1 className='font-bold my-1'>
                    Total Applicants: <span className='pl-4 font-normal'>{singleJob?.applications?.length}</span>
                </h1>

                <h1 className='font-bold my-1'>
                    Posted Date: <span className='pl-4 font-normal'>{singleJob?.createdAt?.split('T')[0]}</span>
                </h1>
            </div>

        </div>
    )
}

export default JobDescription
