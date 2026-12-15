
import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import ApplicantsTable from './ApplicantsTable'
import { Api_Application_End_Point } from '../../utils/constant'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setApplicants } from '../../reduxsetup/applicationSlice'

const Applicants = () => {

    const params = useParams()
    const dispatch = useDispatch()
   const {applicants}=useSelector(store=>store.application)

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const res = await axios.get(
                    `${Api_Application_End_Point}/getApplicants/${params.id}`,
                    { withCredentials: true }
                )

                console.log('Applicants:', res.data)
               
             
                    dispatch(setApplicants(res.data.job))

                

            } catch (error) {
                console.error('Error fetching applicants:', error)
            }
        }

        fetchApplicants()
    }, [dispatch, params.id])

    return (
        <div>
            <Navbar />

            <div className='max-w-7xl mx-auto my-20'>
                <h1 className='text-2xl font-bold'>Applicants: {applicants?.applications?.length}</h1>

                <ApplicantsTable  />
            </div>
        </div>
    )
}

export default Applicants
