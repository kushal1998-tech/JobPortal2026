
import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setSearchJobByText } from '../../reduxsetup/jobSlice'
import AdminJobsTable from './AdminJobsTable'
import useGetAllAdminJobs from '../../hooks/useGetAllAdminJobs'

const AdminJobs = () => {

    useGetAllAdminJobs()

    const [input, setInput] = useState("")
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(setSearchJobByText(input))
    }, [input, dispatch])

    return (
        <div>
            <Navbar />

            <div className='max-w-7xl mx-auto my-20'>
                <div className='flex justify-between items-center my-5'>

                    <Input
                        className='w-fit'
                        placeholder='Search Jobs...'
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />

                    <Button
                        className='bg-blue-500 hover:bg-blue-600'
                        onClick={() => navigate('/admin/newJobs')}
                    >
                        New Jobs
                    </Button>

                </div>

                <AdminJobsTable />

            </div>
        </div>
    )
}

export default AdminJobs
