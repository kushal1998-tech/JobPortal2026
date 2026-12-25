
import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { useSelector } from 'react-redux'

const AppliedJobs = () => {
const {allAppliedJobs}=useSelector(store=>store.job)
console.log(allAppliedJobs)

  return (
    <div className='bg-white border border-gray-200 rounded-xl shadow-sm p-5 my-5'>

        <h1 className='text-xl font-bold text-gray-800 mb-4'>
            Applied Jobs
        </h1>

        <Table>
            <TableCaption className='text-gray-500'>
                A list of your recent job applications.
            </TableCaption>

            <TableHeader>
                <TableRow className='bg-gray-50 hover:bg-gray-50'>
                    <TableHead className='font-bold text-gray-700'>Date</TableHead>
                    <TableHead className='font-bold text-gray-700'>Job Role</TableHead>
                    <TableHead className='font-bold text-gray-700'>Company</TableHead>
                    <TableHead className='text-right font-bold text-gray-700'>Status</TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                {
                    allAppliedJobs.length<=0? <span> You have not applied job yet </span> : allAppliedJobs.map((item, index) => (
                        <TableRow key={index} className='hover:bg-gray-50 transition-colors'>

                            <TableCell className='text-gray-600'>
                                {item?.createdAt}
                            </TableCell>

                            <TableCell className='font-medium text-gray-800'>
                               {item?.job?.title}
                            </TableCell>

                            <TableCell className='text-gray-600'>
                            {item?.job?.company?.companyName}
                            </TableCell>

                            <TableCell className='text-right'>
                                <Badge className='bg-green-100 text-green-700 hover:bg-green-100'>
                                    {item?.status}
                                </Badge>
                            </TableCell>

                        </TableRow>
                    ))
                }
            </TableBody>
        </Table>

    </div>
  )
}

export default AppliedJobs
