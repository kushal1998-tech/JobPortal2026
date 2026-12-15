
import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { MoreHorizontal } from 'lucide-react'
import { useSelector } from 'react-redux'
import { toast } from 'sonner'
import { Api_Application_End_Point } from '../../utils/constant'
import axios from 'axios'

const ApplicantsTable = () => {

    const { applicants } = useSelector(store => store.application)
    const shortListingStatus = ["accepted", "rejected", "shortlisted"]

    const statusHandler = async (status, id) => {
        try {

            axios.defaults.withCredentials = true;
            const res = await axios.post(`${Api_Application_End_Point}/updateStatus/${id}`, { status })

            console.log(res)
            if (res.data.success) {
                toast.success(res.data.message)
                console.log(res.data)
            }
        }
        catch (err) {
            toast.error(err.response?.data?.message)
        }
    }

    return (
        <div>
            <Table>
                <TableCaption>List of Applied Users</TableCaption>

                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Resume</TableHead>
                        <TableHead>Applied Date</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {applicants?.applications?.map((item, index) => (
                        <TableRow key={item._id}>
                            <TableCell>{item?.applicant?.fullName}</TableCell>
                            <TableCell>{item?.applicant?.email}</TableCell>
                            <TableCell>{item?.applicant?.phoneNumber}</TableCell>

                            <TableCell>
                                <a href={item?.applicant?.profile?.resume} target="_blank" rel="noopener noreferrer">
                                    View Resume
                                </a>
                            </TableCell>

                            <TableCell>
                                {new Date(item?.createdAt).toLocaleDateString()}
                            </TableCell>

                            <TableCell className="text-right cursor-pointer">
                                <Popover>
                                    <PopoverTrigger>
                                        <MoreHorizontal />
                                    </PopoverTrigger>

                                    <PopoverContent>
                                        {shortListingStatus.map((status, index) => {
                                            return (
                                                <div key={index} className="flex w-fit items-center my-2 cursor-pointer">
                                                    <span onClick={() => statusHandler(status, item._id)} className="capitalize">{status}</span>
                                                </div>
                                            )
                                        })}
                                    </PopoverContent>
                                </Popover>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}

export default ApplicantsTable

