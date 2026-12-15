
import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useSelector } from 'react-redux'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectValue,
    SelectTrigger
} from '../ui/select'
import axios from 'axios'
import {Api_Job_End_Point} from '../../utils/constant'
import { useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

const CreateJob = () => {

    const { companies } = useSelector(store => store.company)

    const [input, setInput] = useState({
        title: "",
        description: "",
        location: "",
        salary: "",
        position: "",
        jobType: "",
        skillsRequired: "",
        company: ""
    })

    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    // Handle Input Change
    const changeEventHandler = (e) => {
        setInput({
            ...input,
            [e.target.name]: e.target.value
        })
    }

    // Handle Company Selection
    const selectChangeHandler = (value) => {
        setInput({
            ...input,
            company: value
        })
    }

    // Handle Form Submit
   
    
const submitHandler = async (e) => {
    e.preventDefault();

    try {
        setLoading(true);

        const res = await axios.post(
            `${Api_Job_End_Point}/registerJob`,
            input,
            {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true
            }
        );

        if (res.data.success) {
            toast.success(res.data.message);
            navigate('/admin/jobs');
        }

    } catch (err) {
        console.log("Job Create Error:", err.response?.data || err);
        toast.error(
            err.response?.data?.message || "Something went wrong"
        );
    } finally {
        setLoading(false);
    }
};


    return (
        <div>
            <Navbar />

            <div className='max-w-3xl mx-auto my-12 px-4'>

                <div className='bg-white shadow-lg border rounded-xl p-8'>

                    <h1 className='text-3xl font-bold mb-2'>
                        Create New Job
                    </h1>

                    <p className='text-gray-500 mb-8'>
                        Enter the details below to create a new job.
                    </p>

                    <form
                        onSubmit={submitHandler}
                        className='flex flex-col gap-6'
                    >

                        {/* Title */}
                        <div className='w-full'>
                            <Label className='text-base font-semibold'>
                                Title
                            </Label>

                            <Input
                                type='text'
                                name="title"
                                value={input.title}
                                onChange={changeEventHandler}
                                placeholder='Enter job title'
                                className='h-12 text-base focus-visible:ring-0 my-2'
                                required
                            />
                        </div>

                        {/* Description */}
                        <div className='w-full'>
                            <Label className='text-base font-semibold'>
                                Description
                            </Label>

                            <Input
                                type='text'
                                name="description"
                                value={input.description}
                                onChange={changeEventHandler}
                                placeholder='Enter job description'
                                className='h-12 text-base focus-visible:ring-0 my-2'
                                required
                            />
                        </div>

                        {/* Location */}
                        <div className='w-full'>
                            <Label className='text-base font-semibold'>
                                Location
                            </Label>

                            <Input
                                type='text'
                                name="location"
                                value={input.location}
                                onChange={changeEventHandler}
                                placeholder='Enter location'
                                className='h-12 text-base focus-visible:ring-0 my-2'
                                required
                            />
                        </div>

                        {/* Salary */}
                        <div className='w-full'>
                            <Label className='text-base font-semibold'>
                                Salary
                            </Label>

                            <Input
                                type='number'
                                name="salary"
                                value={input.salary}
                                onChange={changeEventHandler}
                                placeholder='Enter salary'
                                className='h-12 text-base focus-visible:ring-0 my-2'
                                required
                            />
                        </div>

                        {/* Position */}
                        <div className='w-full'>
                            <Label className='text-base font-semibold'>
                                Position
                            </Label>

                            <Input
                                type='number'
                                name="position"
                                value={input.position}
                                onChange={changeEventHandler}
                                placeholder='Number of positions'
                                className='h-12 text-base focus-visible:ring-0 my-2'
                                required
                            />
                        </div>

                        {/* Job Type */}
                        <div className='w-full'>
                            <Label className='text-base font-semibold'>
                                Job Type
                            </Label>

                            <Input
                                type='text'
                                name="jobType"
                                value={input.jobType}
                                onChange={changeEventHandler}
                                placeholder='Full Time / Part Time'
                                className='h-12 text-base focus-visible:ring-0 my-2'
                                required
                            />
                        </div>

                        {/* Skills Required */}
                        <div className='w-full'>
                            <Label className='text-base font-semibold'>
                                Skills Required
                            </Label>

                            <Input
                                type='text'
                                name="skillsRequired"
                                value={input.skillsRequired}
                                onChange={changeEventHandler}
                                placeholder='React, Node.js, MongoDB'
                                className='h-12 text-base focus-visible:ring-0 my-2'
                                required
                            />
                        </div>

                        {/* Company Dropdown */}
                        <div className='w-full'>
                            <Label className='text-base font-semibold'>
                                Company
                            </Label>

                            {companies?.length > 0 ? (
                                <Select
                                    value={input.company}
                                    onValueChange={selectChangeHandler}
                                    required
                                >
                                    <SelectTrigger className='h-12 my-2'>
                                        <SelectValue placeholder='Select a company' />
                                    </SelectTrigger>

                                    <SelectContent>
                                        <SelectGroup>
                                            {companies.map((company) => (
                                                <SelectItem
                                                    key={company._id}
                                                    value={company._id}
                                                >
                                                    {company.companyName}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            ) : (
                                <p className='text-sm text-red-500 mt-2'>
                                    No company found. Please register a company first.
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <Button
                            type='submit'
                            disabled={loading || !companies?.length || !input.company}
                            className='w-full flex items-center justify-center my-2 rounded-xl bg-amber-200 text-black hover:bg-amber-300'
                        >
                            {loading ? (
                                <>
                                    <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                                    Please Wait...
                                </>
                            ) : (
                                'Post Job'
                            )}
                        </Button>

                    </form>
                </div>
            </div>
        </div>
    )
}

export default CreateJob

