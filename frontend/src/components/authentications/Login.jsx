


import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Api_User_End_Point} from '../../utils/constant'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading, setUser } from '../../reduxsetup/authSlice'
import { Loader2 } from 'lucide-react'

const Login = () => {

    const [input, setInput] = useState({
        email: "",
        password: "",
        role: ""
    })

    const { loading,user } = useSelector((state) => state.auth)

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value })
    }

    const submitHandler = async (e) => {
        e.preventDefault()

        dispatch(setLoading(true))

        try {
            const res = await axios.post(`${Api_User_End_Point}/login`, input, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true
            })

            if (res.data.success) {

                dispatch(setUser(res.data.user))
console.log(setUser(res.data.user))
                toast.success(res.data.message)

                navigate('/')
            }
            else {
                toast.error(res.data.message)
            }

        }
        catch (err) {
            console.log(err)

            toast.error(
                err.response?.data?.message || "Something went wrong"
            )
        }
        finally {
            dispatch(setLoading(false))
        }
    }

    useEffect(() => {
        if (user) {
            navigate('/')
        }

    }, [user, navigate])

    return (
        <div>
            <Navbar />

            <div className='flex items-center justify-center max-w-7xl mx-auto'>

                <form
                    onSubmit={submitHandler}
                    className='w-1/2 border border-gray-200 rounded-md p-4 my-10'
                >

                    <h1 className='font-bold text-xl mb-5 bg-blue-200'>
                        Login
                    </h1>

                    <div className='my-2'>
                        <Label>Email</Label>

                        <Input
                            type="email"
                            name="email"
                            value={input.email}
                            onChange={changeEventHandler}
                            placeholder='@gmail.com'
                        />
                    </div>

                    <div className='my-2'>
                        <Label>Password</Label>

                        <Input
                            type="password"
                            name="password"
                            value={input.password}
                            onChange={changeEventHandler}
                            placeholder='*******'
                        />
                    </div>

                    <div className="flex items-center justify-between">

                        <RadioGroup className="flex items-center gap-6">

                            <div className="flex items-center space-x-2">

                                <Input
                                    className="cursor-pointer"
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
                                    className="cursor-pointer"
                                    type="radio"
                                    name="role"
                                    value="recruiter"
                                    checked={input.role === 'recruiter'}
                                    onChange={changeEventHandler}
                                />

                                <Label>Recruiter</Label>
                            </div>

                        </RadioGroup>

                    </div>

                    {
                        loading ?
                            <Button className='w-full my-4' disabled>
                                <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                                Please wait ...
                            </Button>
                            :
                            <Button className='bg-[#22ab774a] w-full my-4' type="submit">
                                Submit
                            </Button>
                    }

                    <span>
                        Not have an account?{" "}

                        <Link
                            to="/signup"
                            className="text-amber-300 hover:underline"
                        >
                            Signup
                        </Link>
                    </span>

                </form>

            </div>
        </div>
    )
}

export default Login
