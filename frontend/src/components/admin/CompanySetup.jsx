import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Button } from '../ui/button'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import axios from 'axios'
import { Company_Api_End_Point } from '../../utils/constant'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useSelector } from 'react-redux'
import useFetchAllCompany from '../../hooks/useGetSingleCompany'
import useGetSingleCompany from '../../hooks/useGetSingleCompany'

const CompanySetup = () => {
     useGetSingleCompany();

    const [input, setInput] = useState({
        companyName: "",
        description: "",
        website: "",
        location: "",
        file: ""
    })

   
    const {singleCompany}=useSelector(store=>store.company)

    const [loading, setLoading] = useState(false)

    const params = useParams()
    const navigate = useNavigate()

    const changeEventHandler = (e) => {
        setInput({
            ...input,
            [e.target.name]: e.target.value
        })
    }

    const fileChangeHandler = (e) => {
        const file = e.target.files?.[0]

        setInput({
            ...input,
            file
        })
    }

    const submitHandler = async (e) => {
        e.preventDefault()

        const formData = new FormData()

        formData.append("companyName", input.companyName)
        formData.append("description", input.description)
        formData.append("website", input.website)
        formData.append("location", input.location)

        if (input.file) {
            formData.append("file", input.file)
        }

        try {
            setLoading(true)

            const res = await axios.post(
                `${Company_Api_End_Point}/updateCompany/${params.id}`,
                formData,
                {
                    withCredentials: true
                }
            )

            if (res.data.success) {
                toast.success(res.data.message)
                navigate('/admin/companies')
            }

        } catch (error) {
            console.log("Company Update Error:", error.response?.data || error)

            toast.error(
                error.response?.data?.message || "Company update failed"
            )

        } finally {
            setLoading(false)
        }
    }
      useEffect(()=>{
       setInput({
         companyName: singleCompany.companyName || "",
        description: singleCompany.description || "",
        website: singleCompany.website || "",
        location: singleCompany.location || "",
        file: singleCompany.file || null

       })

    },[singleCompany])

    return (
        <div>
            <Navbar />

            <div className='max-w-xl mx-auto my-20'>

                <form onSubmit={submitHandler}>

                    <div className='flex items-center gap-5 p-8'>

                        <Button
                            type="button"
                            onClick={() => navigate('/admin/companies')}
                            variant='outline'
                            className='flex items-center gap-2 text-gray-500 font-semibold'
                        >
                            <ArrowLeft />
                            <span>Back</span>
                        </Button>

                        <h1 className='font-bold text-xl'>
                            Company Setup
                        </h1>

                    </div>

                    <div className='grid grid-cols-2 gap-6'>

                        <div>
                            <Label>Company Name</Label>
                            <Input
                                type='text'
                                name='companyName'
                                value={input.companyName}
                                onChange={changeEventHandler}
                            />
                        </div>

                        <div>
                            <Label>Description</Label>
                            <Input
                                type='text'
                                name='description'
                                value={input.description}
                                onChange={changeEventHandler}
                            />
                        </div>

                        <div>
                            <Label>Website</Label>
                            <Input
                                type='text'
                                name='website'
                                value={input.website}
                                onChange={changeEventHandler}
                            />
                        </div>

                        <div>
                            <Label>Location</Label>
                            <Input
                                type='text'
                                name='location'
                                value={input.location}
                                onChange={changeEventHandler}
                            />
                        </div>

                        <div>
                            <Label>Logo</Label>
                            <Input
                                type='file'
                                accept='image/*'
                                onChange={fileChangeHandler}
                            />
                        </div>

                    </div>

                    <Button
                        className='w-full my-4'
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                                Please wait...
                            </>
                        ) : (
                            'Update'
                        )}
                    </Button>

                </form>

            </div>
        </div>
    )
}

export default CompanySetup