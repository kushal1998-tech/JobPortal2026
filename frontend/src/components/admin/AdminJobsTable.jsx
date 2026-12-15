

import React, { useEffect, useState } from 'react'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '../ui/table'

import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { MoreHorizontal, Edit2, Users } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const AdminJobsTable = () => {

    // Redux se admin jobs aur search text
    const { allAdminJobs = [], searchJobByText = "" } =
        useSelector(store => store.job || {})
  

    const [filterJob, setFilterJob] = useState([])

    const navigate = useNavigate()

    // Search ke according jobs filter karna
    useEffect(() => {

        const jobs = Array.isArray(allAdminJobs) ? allAdminJobs : []

        const searchText = (searchJobByText || "").toLowerCase()

        const filteredJobs = jobs.filter((job) => {

            if (!searchText) {
                return true
            }

            return (
                job?.title?.toLowerCase().includes(searchText) ||
                job?.company?.companyName?.toLowerCase().includes(searchText) ||
                job?.location?.toLowerCase().includes(searchText)
            )
        })

        setFilterJob(filteredJobs)

    }, [allAdminJobs, searchJobByText])


    return (
        <div>

            <Table>

                <TableCaption>
                    A list of your recent posted jobs
                </TableCaption>

                <TableHeader>
                    <TableRow>
                        <TableHead>Company Name</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">
                            Action
                        </TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>

                    {filterJob.length <= 0 ? (

                        <TableRow>
                            <TableCell colSpan={4} className="text-center">
                                Jobs not found
                            </TableCell>
                        </TableRow>

                    ) : (

                        filterJob.map((job) => (

                            <TableRow key={job._id}>

                                <TableCell>
                                    {job?.company?.companyName || "N/A"}
                                </TableCell>

                                <TableCell>
                                    {job?.title || "N/A"}
                                </TableCell>

                                <TableCell>
                                    {job?.createdAt
                                        ? new Date(job.createdAt).toLocaleDateString()
                                        : "N/A"}
                                </TableCell>

                                <TableCell className="text-right">

                                    <Popover>
                                        <PopoverTrigger>
                                            <MoreHorizontal />
                                        </PopoverTrigger>

                                        <PopoverContent className="w-32">

                                            <div
                                                onClick={() => navigate(`/admin/jobs/${job._id}`)}
                                                className="flex items-center gap-2 cursor-pointer"
                                            >
                                                <Edit2 className="w-4" />
                                                <span>Edit</span>
                                            </div>

                                             <div
                                                onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}
                                                className="flex items-center gap-2 cursor-pointer"
                                            >
                                                <Users className="w-4" />
                                                <span>View Applicants</span>
                                            </div>

                                        </PopoverContent>
                                    </Popover>

                                </TableCell>

                            </TableRow>

                        ))

                    )}

                </TableBody>

            </Table>

        </div>
    )
}

export default AdminJobsTable
