import React from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'

const JobDescription = () => {
    const isApplied=true
  return (
    <div className='max-w-7xl mx-auto my-10'>
        <div className='flex items-center justify-between'>
                <h1 className='font-bold text-xl'> Title</h1>
        <div >
             <div >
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

        </div>
        <Button disabled={isApplied} className={`rounded-lg ${isApplied ? 'bg-[#223ea4] cursor-not-allowed': 'bg-[#c12099] hover:bg-[#1b83b4]'}`}>
            {
                isApplied ? ' Already Appied' :'Apply Now'
            }
            </Button>
</div>
            <h1 className='border-b-2 border-gray-200 font-medium py-4'> Job Description</h1>
            <div className='my-4'>
                <h1 className='font-bold my-1'>Role:<span className='pl-4 font-normal text-gray-700'> FullStack Java Developer</span> </h1>
                 <h1 className='font-bold my-1'>Location:<span className='pl-4 font-normal text-gray-700'> Delhi</span> </h1>
                  <h1 className='font-bold my-1'>Description:<span className='pl-4 font-normal text-gray-700'> Lorem, ipsum dolor sit amet consectetur adipisicing elit. Distinctio, officia?</span> </h1>
                   <h1 className='font-bold my-1'>Experience:<span className='pl-4 font-normal text-gray-700'> 4yrs</span> </h1>
                    <h1 className='font-bold my-1'>Salary:<span className='pl-4 font-normal text-gray-700'> 20Lpa</span> </h1>
                     <h1 className='font-bold my-1'>Total Applicants:<span className='pl-4 font-normal text-gray-700'> 5</span> </h1>
                      <h1 className='font-bold my-1'>Postade Date:<span className='pl-4 font-normal text-gray-700'> 10/11/2026</span> </h1>
            
         
    </div>
        </div>
    
  )
}

export default JobDescription