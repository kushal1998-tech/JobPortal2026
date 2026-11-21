
import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import CompanyTable from './CompanyTable'
import { useNavigate } from 'react-router-dom'
import useFetchAllCompany from '../../hooks/useFetchAllCompany'
import { useDispatch } from 'react-redux'
import { setSearchCompanyByText } from '../../reduxsetup/companySlice'

const Companies = () => {

    useFetchAllCompany()

    const [input, setInput] = useState("")
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(setSearchCompanyByText(input))
    }, [input, dispatch])

    return (
        <div>
            <Navbar />

            <div className='max-w-7xl mx-auto my-20'>
                <div className='flex justify-between items-center my-5'>

                    <Input
                        className='w-fit'
                        placeholder='Search Companies...'
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />

                    <Button
                        className='bg-blue-500 hover:bg-blue-600'
                        onClick={() => navigate('/admin/createCompany')}
                    >
                        New Company
                    </Button>

                </div>

                <CompanyTable />
            </div>
        </div>
    )
}

export default Companies
