
import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setSearchQuery } from '../reduxsetup/jobSlice'

const HeroSection = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [query, setQuery] = useState()

const searchJobHandler = () => {
   

    dispatch(setSearchQuery(query))
    navigate("/browse")
}

  return (
    <div className='text-center'>
      <div className='flex flex-col gap-5 my-10'>

        <h2 className='mx-auto px-4 py-2 rounded-full bg-brown-300 text-[#116a33ab]'>
          Ind No 1 Job Searching Website
        </h2>

        <h1 className='text-5xl font-bold text-[#8c22d2ab]'>
          Search & Apply <br />
          <span className='text-[#1a7bc1ab]'>
            Your Dream Jobs
          </span>
        </h1>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Nesciunt a quisquam esse doloremque quae dolorum.
        </p>

        <div className='flex w-[40%] shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto'>

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className='outline-none border-none w-full'
            type='text'
            placeholder='Search your Dream Job'
          />

          <Button
            onClick={searchJobHandler}
            className='rounded-r-full bg-[#e432bbab]'
          >
            <Search className='h-5 w-5' />
          </Button>

        </div>
      </div>
    </div>
  )
}

export default HeroSection
