
import React, { useState, useEffect } from 'react'
import Navbar from './shared/Navbar'
import { Avatar, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Contact, Mail, Pen } from 'lucide-react'
import { Badge } from './ui/badge'
import { Label } from './ui/label'
import AppliedJobs from './AppliedJobs'


import UpdateProfilePage from './UpdateProfilePage'
import { useSelector } from 'react-redux'
import useGetAppliedJobs from '../hooks/useGetAppliedJob'

const Profile = () => {
    useGetAppliedJobs()
    console.log(useGetAppliedJobs)

    const [open, setOpen] = useState(false)

    const { user } = useSelector(store => store.auth)

    // Resume data
    const resumeUrl = user?.profile?.resume

    const resumeName =
        user?.profile?.resumeOriginalName ||
        user?.profile?.originalResumeName ||
        'Resume'

    // Check user and profile data
    useEffect(() => {
        console.log("Complete User Data:", user)
        console.log("Profile Data:", user?.profile)
        console.log("Resume URL:", resumeUrl)
        console.log("Resume Name:", resumeName)

        console.log("Resume Uploaded:", !!resumeUrl)
        console.log("Resume Name Available:", resumeName !== 'Resume')

    }, [user])

    return (
        <div>
            <Navbar />

            <div className='max-w-7xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8'>

                <div className='flex items-center gap-4'>

                    <Avatar className='h-24 w-24'>
                        <AvatarImage src="https://st2.depositphotos.com/3591429/5246/i/450/depositphotos_52467319-stock-photo-business-people-working-in-office.jpg" />
                    </Avatar>

                    <div>
                        <h1 className='font-medium text-xl'>
                            {user?.fullName}
                        </h1>

                        <p className='text-gray-500'>
                            {user?.profile?.bio || 'No bio added'}
                        </p>
                    </div>

                </div>

                <Button
                    onClick={() => setOpen(true)}
                    className='text-right'
                    variant='outline'
                >
                    <Pen />
                </Button>

            </div>

            <div className='max-w-7xl mx-auto my-5'>

                <div className='flex items-center gap-4 my-2'>
                    <Mail />
                    <span>{user?.email}</span>
                </div>

                <div className='flex items-center gap-4 my-2'>
                    <Contact />
                    <span>{user?.phoneNumber}</span>
                </div>

            </div>

            {/* Skills Section */}

            <div className='max-w-7xl mx-auto my-5'>

                <h1 className='font-bold text-lg mb-3'>
                    Skills
                </h1>

                <div className='flex items-center flex-wrap gap-2 border border-gray-200 rounded-lg p-4 min-h-14'>

                    {
                        user?.profile?.skills &&
                        user?.profile?.skills.length !== 0 ?

                            user?.profile?.skills.map((item, index) => (
                                <Badge key={index} className='px-3 py-1'>
                                    {item}
                                </Badge>
                            ))

                            :

                            <span className='text-gray-500'>NA</span>
                    }

                </div>

            </div>

            {/* Resume Section */}

            <div className='max-w-7xl mx-auto my-5'>

                <div className='grid w-full max-w-sm items-center gap-1.5'>

                    <Label className='text-md font-bold'>
                        Resume
                    </Label>

                    {
                        resumeUrl ?

                            <a
                                href={resumeUrl}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='text-blue-500 underline'
                            >
                                {resumeName !== 'Resume' ? resumeName : 'View Resume'}
                            </a>

                            :

                            <span>NA</span>
                    }

                </div>

            </div>

            <div className='max-w-4xl mx-auto bg-white rounded-2xl'>

                <h1 className='font-bold text-lg my-5'>
                    Applied Jobs
                </h1>

                <AppliedJobs />

            </div>

            <UpdateProfilePage
                open={open}
                setOpen={setOpen}
            />

        </div>
    )
}

export default Profile
