

import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import { Avatar, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Contact, Mail, Pen } from 'lucide-react'
import { Badge } from './ui/badge'
import { Label } from './ui/label'
import AppliedJobs from './AppliedJobs'
import UpdateProfilePage from './UpdateProfilePage'

const skills = ["javaScript", "nodejs", "expressJs", "React"]
 const isResume = true
const Profile = () => {

   const [open,setOpen]=useState(false)

    return (
        <div>
            <Navbar />

            <div className='max-w-7xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8'>

                <div className='flex items-center gap-4'>

                    <Avatar className='h-24 w-24'>
                        <AvatarImage src="https://st2.depositphotos.com/3591429/5246/i/450/depositphotos_52467319-stock-photo-business-people-working-in-office.jpg" />
                    </Avatar>

                    <div>
                        <h1 className='font-medium text-xl'>FullName</h1>
                        <p className='text-gray-500'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque, facere.
                        </p>
                    </div>

                </div>

                <Button onClick={ ()=>setOpen(true)} className='text-right' variant='outline'>
                    <Pen />
                </Button>

            </div>

            <div className='my-5'>

                <div className='flex items-center gap-4 my-2'>
                    <Mail />
                    <span>kush@gmail.com</span>
                </div>

                <div className='flex items-center gap-4 my-2'>
                    <Contact />
                    <span>09876555443</span>
                </div>

            </div>

            <div className='my-5'>
                <h1 className='font-bold text-lg'>Skills</h1>

                <div className='flex items-center gap-1'>
                    {
                        skills.length !== 0 ?
                            skills.map((item, index) => (
                                <Badge key={index} className='mx-1'>
                                    {item}
                                </Badge>
                            ))
                            :
                            <span>NA</span>
                    }
                </div>

            </div>

            <div className='grid w-full max-w-sm items-center gap-1.5'>
                <Label className='text-md font-bold'>Resume</Label>

                {
                    isResume ?
                        <a
                            target='_blank'
                            rel='noopener noreferrer'
                            href='https://kushal'
                            className='text-blue-500'
                        >
                            View Resume
                        </a>
                        :
                        <span>NA</span>
                }

            </div>

            <div className='max-w-4xl mx-auto bg-white rounded-2xl'>
                <h1 className='font-bold text-lg my-5'>Applied Jobs</h1>

                <AppliedJobs />

            </div>
            <UpdateProfilePage open={open} setOpen={setOpen}/>

        </div>
    )
}

export default Profile
