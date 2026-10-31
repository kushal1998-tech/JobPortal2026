

import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup } from '../ui/radio-group'
import { Button } from '../ui/button'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import Api_User_End_Point from '../../utils/constant'
import { toast } from 'sonner'

const Signup = () => {

    const [input, setInput] = useState({
        fullName: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: "",
        file: ""
    })

    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value })
    }

    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] })
    }

    const submitHandler = async (e) => {
        e.preventDefault();

        const formData = new FormData()

        formData.append("fullName", input.fullName)
        formData.append("email", input.email)
        formData.append("phoneNumber", input.phoneNumber)
        formData.append("password", input.password)
        formData.append("role", input.role)

        if (input.file) {
            formData.append("file", input.file)
        }

       try {
    const res = await axios.post(`${Api_User_End_Point}/register`, formData, {
        withCredentials: true
    })

    console.log("Backend Response:", res.data)

    if (res.data.success) {
        toast.success(res.data.message)
        navigate("/login")
    }
    else {
        toast.error(res.data.message)
    }
}
catch (err) {
    console.log("Frontend Error:", err)
    toast.error(err.response?.data?.message || "Something went wrong")
}
    }

    return (
        <div>
            <Navbar />

            <div className='flex items-center justify-center max-w-7xl mx-auto'>
                <form onSubmit={submitHandler} className='w-1/2 border border-gray-200 rounded-md p-4 my-10'>

                    <h1 className='font-bold text-xl mb-5 bg-blue-200'>
                        SignUp
                    </h1>

                    <div className='my-2'>
                        <Label>FullName</Label>
                        <Input
                            type="text"
                            value={input.fullName}
                            name="fullName"
                            onChange={changeEventHandler}
                            placeholder='Kushal'
                        />
                    </div>

                    <div className='my-2'>
                        <Label>Email</Label>
                        <Input
                            type="email"
                            value={input.email}
                            name="email"
                            onChange={changeEventHandler}
                            placeholder='@gmail.com'
                        />
                    </div>

                    <div className='my-2'>
                        <Label>PhoneNumber</Label>
                        <Input
                            type="text"
                            value={input.phoneNumber}
                            name="phoneNumber"
                            onChange={changeEventHandler}
                            placeholder='000000000'
                        />
                    </div>

                    <div className='my-2'>
                        <Label>Password</Label>
                        <Input
                            type="password"
                            value={input.password}
                            name="password"
                            onChange={changeEventHandler}
                            placeholder='*********'
                        />
                    </div>

                    <div className="flex items-center justify-between">

                        <RadioGroup className="flex items-center gap-6">

                            <div className="flex items-center space-x-2">
                                <Input
                                    type="radio"
                                    name="role"
                                    value="student"
                                    checked={input.role === 'student'}
                                    onChange={changeEventHandler}
                                />
                                <Label>Student</Label>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Input
                                    type="radio"
                                    name="role"
                                    value="recruiter"
                                    checked={input.role === 'recruiter'}
                                    onChange={changeEventHandler}
                                />
                                <Label>Recruiter</Label>
                            </div>

                        </RadioGroup>

                        <div className='flex items-center gap-5'>
                            <Label>Profile</Label>
                            <Input
                                accept="image/*"
                                type="file"
                                onChange={changeFileHandler}
                                className="cursor-pointer"
                            />
                        </div>

                    </div>

                    <Button className='bg-[#22ab774a] w-full my-4' type="submit">
                        Submit
                    </Button>

                    <span>
                        Already have an account?{" "}
                        <Link to="/login" className="text-amber-300 hover:underline">
                            Login
                        </Link>
                    </span>

                </form>
            </div>
        </div>
    )
}

export default Signup
