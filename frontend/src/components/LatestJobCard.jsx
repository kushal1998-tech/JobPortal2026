import React from 'react'
import { Badge } from './ui/badge'

const LatestJobCard = () => {
  return (
    <div className='p-5 rounded-md shadow-2xl bg-blue border border-gray-200 cursor-pointer '>

<div >
    <h1 className='font-medium text-lg '>CompanyName</h1>
    <p className='text-sm text-gray-600'>India</p>
</div>

<div>
    <h1 className='font-medium text-lg '>Job Title</h1>
    <p className='text-sm text-gray-600'>Lorem ipsum dolor sit amet.</p>
</div>
<div className='flex items-center gap-2 mt-4'>
<Badge className={'text-[#1d89cbac]'}variant='ghost'>12 position</Badge>
<Badge className={'text-[#a41387ac]' }variant='ghost'>Part Time </Badge>
<Badge className={'text-[#13bb4eac]'} variant='ghost'>20LPA</Badge>
</div>
    </div>
  )
}

export default LatestJobCard