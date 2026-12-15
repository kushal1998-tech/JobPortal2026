
import React from 'react'
import { Button } from './ui/button'
import { BookMarked } from 'lucide-react'
import { Avatar, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const Job = ({job}) => {

    const navigate = useNavigate();

    const dayFunction=(mongodbTime)=>{
        const createdAt=new Date(mongodbTime)
        const currentDate=new Date()
        const timeDifference=currentDate.getTime()-createdAt.getTime()
        const daysDifference=Math.floor(timeDifference/(1000*60*60*24))
        return daysDifference
    }
   
    

    return (
        <div className='p-5 rounded-md shadow-xl bg-white border border-gray-100'>

            <div className='flex items-center justify-between'>

                <span className='text-sm text-gray-500'>
                    {dayFunction(job?.createdAt)} Days Ago
                </span>

                <Button className='p-2' variant='outline' size='icon'>
                    <BookMarked />
                </Button>

            </div>

            <div className='flex items-center gap-3 my-4'>

                <Avatar>
                    <AvatarImage src={job?.company?.logo || 'https://st2.depositphotos.com/3591429/5246/i/450/depositphotos_52467319-stock-photo-business-people-working-in-office.jpg'} />
                </Avatar>

                <div>
                    <h1 className='font-medium text-lg'>
                        {job?.company?.companyName || 'Company Name'}
                    </h1>

                    <p className='text-sm text-gray-500'>
                        {job?.company?.location || job?.location || 'Location'}
                    </p>
                </div>

            </div>

            <div className='flex items-center gap-2 mt-4'>
                <h1 className='font-medium text-lg'>Title</h1>
                <p className='text-sm text-gray-600'>
                    {job?.title || 'Job Title'}
                </p>
            </div>

            <div>
                <Badge className='text-[#1d89cbac]' variant='ghost'>
                    {job?.positions || 12} positions
                </Badge>

                <Badge className='text-[#a41387ac]' variant='ghost'>
                    {job?.jobType || 'Part Time'}       
                </Badge>

                <Badge className='text-[#13bb4eac]' variant='ghost'>
                    {job?.salary || '20LPA'}
                </Badge>
            </div>

            <div className='flex items-center gap-4 mt-4'>

                <Button
                    onClick={() => navigate(`/jobDescription/${job?._id}`)}
                    variant='outline'
                >
                    Details
                </Button>

                <Button className='bg-[#2b1ea1]'>
                    Save For Later..
                </Button>

            </div>

        </div>
    )
}

export default Job

