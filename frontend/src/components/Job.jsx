
import React from 'react'
import { Button } from './ui/button'
import { BookMarked } from 'lucide-react'
import { Avatar, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const Job = () => {

    const navigate = useNavigate();
    const jobId = "uyyttrreddff"

    return (
        <div className='p-5 rounded-md shadow-xl bg-white border border-gray-100'>

            <div className='flex items-center justify-between'>

                <span className='text-sm text-gray-500'>
                    2 Days Ago
                </span>

                <Button className='p-2' variant='outline' size='icon'>
                    <BookMarked />
                </Button>

            </div>

            <div className='flex items-center gap-3 my-4'>

                <Avatar>
                    <AvatarImage src="https://st2.depositphotos.com/3591429/5246/i/450/depositphotos_52467319-stock-photo-business-people-working-in-office.jpg" />
                </Avatar>

                <div>
                    <h1 className='font-medium text-lg'>
                        Company Name
                    </h1>

                    <p className='text-sm text-gray-500'>
                        India
                    </p>
                </div>

            </div>

            <div className='flex items-center gap-2 mt-4'>
                <h1 className='font-medium text-lg'>Title</h1>
                <p className='text-sm text-gray-600'>
                    Lorem ipsum dolor sit amet.
                </p>
            </div>

            <div>
                <Badge className='text-[#1d89cbac]' variant='ghost'>
                    12 position
                </Badge>

                <Badge className='text-[#a41387ac]' variant='ghost'>
                    Part Time
                </Badge>

                <Badge className='text-[#13bb4eac]' variant='ghost'>
                    20LPA
                </Badge>
            </div>

            <div className='flex items-center gap-4 mt-4'>

                <Button
                    onClick={() => navigate(`/jobDescription/${jobId}`)}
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

