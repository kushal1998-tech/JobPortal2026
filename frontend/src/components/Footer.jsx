
import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer className='bg-gray-900 text-white py-6 mt-10'>

            <div className='max-w-7xl mx-auto px-5'>

                <div className='flex flex-col md:flex-row justify-between items-center gap-5'>

                    <div>
                        <h2 className='text-2xl font-bold'>
                            Job<span className='text-purple-500'>Portal</span>
                        </h2>
                        <p className='text-gray-400 text-sm mt-2'>
                            Find your dream job with us.
                        </p>
                    </div>

                    <div className='flex gap-5 text-sm text-gray-300'>
                        <Link to="/" className='hover:text-purple-400'>
                            Home
                        </Link>

                        <Link to="/jobs" className='hover:text-purple-400'>
                            Jobs
                        </Link>

                        <Link to="/login" className='hover:text-purple-400'>
                            Login
                        </Link>

                        <Link to="/signup" className='hover:text-purple-400'>
                            Signup
                        </Link>
                    </div>

                </div>

                <div className='border-t border-gray-700 mt-6 pt-5 text-center'>
                    <p className='text-gray-400 text-sm'>
                        © {new Date().getFullYear()} JobPortal. All Rights Reserved.
                    </p>
                </div>

            </div>

        </footer>
    )
}

export default Footer

