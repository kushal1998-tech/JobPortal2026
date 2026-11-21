
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { AvatarImage } from "../ui/avatar";
import { LogOut, User2Icon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../../reduxsetup/authSlice";
import { toast } from "sonner";
import { Api_User_End_Point } from "../../utils/constant";
import axios from "axios";

const Navbar = () => {

    const { user } = useSelector(store => store.auth)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const logoutHandler = async (e) => {
        try {
            const res = await axios.get(`${Api_User_End_Point}/logout`, {
                withCredentials: true
            })

            if (res.data.success) {
                toast.success(res.data.message)
                dispatch(setUser(null))
                navigate('/')
            }
        }
        catch (err) {
            console.log(err)
        }
    }

    return (
        <div className="bg-white">
            <div className="flex items-center justify-between mx-auto max-w-7xl h-16">

                <div className="flex item-center gap-12">
                    <h1 className="text-2xl font-bold">
                        Job <span className="text-[#0250f8]">Portal</span>
                    </h1>
                </div>

                <div className="flex items-center gap-10">

                    <ul className="flex items-center gap-5">

                        {
                            user?.role === "recruiter" ? (
                                <>
                                    <li>
                                        <Link to="/admin/companies">Companies</Link>
                                    </li>

                                    <li>
                                        <Link to="/admin/jobs">Jobs</Link>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li><Link to='/'>Home</Link></li>
                                    <li><Link to='/jobs'>Jobs</Link></li>
                                    <li><Link to='/browse'>browse</Link></li>
                                </>
                            )
                        }

                    </ul>

                    {
                        !user ? (
                            <div className="flex item-center gap-2">

                                <Link to="/login">
                                    <Button variant="outline">Login</Button>
                                </Link>

                                <Link to='/signup'>
                                    <Button className="bg-[#452778] hover:bg-[#5412c7]">
                                        Signup
                                    </Button>
                                </Link>

                            </div>
                        ) : (

                            <Popover>

                                <PopoverTrigger asChild>
                                    <Avatar className="cursor-pointer">
                                        <AvatarImage
                                            src={user?.profile?.profilePicture || "https://i.pravatar.cc/150?img=12"}
                                            alt="user"
                                        />
                                        <AvatarFallback>KK</AvatarFallback>
                                    </Avatar>
                                </PopoverTrigger>

                                <PopoverContent className='w-80'>

                                    <div className="flex gap-4 space-y-2">

                                        <Avatar className="cursor-pointer">
                                            <AvatarImage
                                                src={user?.profile?.profilePicture || "https://i.pravatar.cc/150?img=12"}
                                                alt="User"
                                            />
                                            <AvatarFallback>KK</AvatarFallback>
                                        </Avatar>

                                        <div>
                                            <h4 className="font font-medium">
                                                {user?.fullName || 'User Name'}
                                            </h4>

                                            <p className="text-sm text-muted-foreground">
                                                {user?.profile?.bio || 'User Bio'}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="flex flex-col my-2 text-amber-200">

                                        {
                                            user?.role === 'student' && (
                                                <div className="flex w-fit items-center gap-2 cursor-pointer">
                                                    <User2Icon />

                                                    <Button variant="link">
                                                        <Link to='/profile'>
                                                            View Profile
                                                        </Link>
                                                    </Button>
                                                </div>
                                            )
                                        }

                                        <div className="flex w-fit items-center gap-2 cursor-pointer">
                                            <LogOut />

                                            <Button onClick={logoutHandler} variant="link">
                                                Logout
                                            </Button>
                                        </div>

                                    </div>

                                </PopoverContent>

                            </Popover>
                        )
                    }

                </div>

            </div>
        </div>
    )
}

export default Navbar;


