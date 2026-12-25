
import React from 'react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const LatestJobCard = ({ job }) => {
  const navigate=useNavigate()
  return (
    <div onClick={()=> navigate(`/jobDescription/${job._id}`)} className='p-5 rounded-md shadow-2xl bg-white border border-gray-200 cursor-pointer'>

      <div>
        <h1 className='font-medium text-lg'>
          {job?.company?.companyName || 'Company Name'}
        </h1>

        <p className='text-sm text-gray-600'>
          {job?.company?.location || job?.location || 'Location'}
        </p>
      </div>

      <div className='mt-3'>
        <h1 className='font-medium text-lg'>
          {job?.title || 'Job Title'}
        </h1>

        <p className='text-sm text-gray-600'>
          {job?.description || 'Job Description'}
        </p>
      </div>

      <div className='flex items-center gap-2 mt-4 flex-wrap'>

        <Badge className='text-[#1d89cbac]' variant='ghost'>
          {job?.position} Positions
        </Badge>

        <Badge className='text-[#a41387ac]' variant='ghost'>
          {job?.jobType}
        </Badge>

        <Badge className='text-[#13bb4eac]' variant='ghost'>
          {job?.salary || 'Salary not specified'}
        </Badge>

      </div>

    </div>
  )
}

export default LatestJobCard
