import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {  Company_Api_End_Point } from '../../utils/constant'
import { useDispatch } from 'react-redux'
import { setSingleCompany } from '../../reduxsetup/companySlice'
import { toast } from 'sonner'

const CreateCompany = () => {

    const [companyName, setCompanyName] = useState()
    const navigate=useNavigate()
    const dispatch=useDispatch()

    const registerCompany=async()=>{
        try{
const res=await axios.post(`${Company_Api_End_Point}/companyRegister`,{
    companyName:companyName
}

,{
    headers:{
        "Content-Type":"application/json"
    },    withCredentials:true
});

if(res?.data?.success){
    dispatch(setSingleCompany(res.data?.company))
    console.log("Company registered successfully:", res.data?.company);
    toast.success(res.data.message)
    const companyId=res.data?.company?._id
    console.log("Company ID:", companyId);
    navigate(`/admin/companies/${companyId}`)
}

        }
        catch(err){
            toast.error("Failed to register company")
            console.log(err)
            
    console.log("Status:", err.response?.status);
    console.log("Backend Message:", err.response?.data);

        }
    }
    return (
        <div>
            <Navbar />
            <div className='max-w-7xl mx-auto my-20'>
                <div className='my-10'> <h1 className='text-2xl font-bold'>Register Your Company Name </h1>
                    <p className='text-gray-500'> what is your company's name?</p>
                </div>


                <Label className='text-gray-400'>Company Name</Label>
                <Input type='text' className='my-2' placeholder='Google ,Amazon, etc..' 
                onChange={(e)=>setCompanyName(e.target.value)}
                />

                <div className='flex items-center gap-2 my-10'>
                    <Button className='bg-[#25ab66] hover:bg-[#cb891f4a]' varient='outline' onClick={() => navigate('/admin/companies')}>
                        Cancel
                    </Button>
                    <Button onClick={registerCompany}>Continue</Button>

                </div>



            </div>
        </div>
    )
}

export default CreateCompany