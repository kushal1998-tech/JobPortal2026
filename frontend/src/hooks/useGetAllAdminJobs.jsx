

import { setAllAdminJobs, setAllJobs } from '../reduxsetup/jobSlice';
import { Api_Job_End_Point } from '../utils/constant';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const useGetAllAdminJobs = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchAdminJobs = async () => {
            try {
                const res = await axios.get(
                    `${Api_Job_End_Point}/getAdminJobs`,
                    {
                        withCredentials: true,
                    }
                );

                console.log("API Response:", res.data);

                if (res.data.success) {
                    console.log(res.data.job)
                    dispatch(setAllAdminJobs(res.data.job || []));
                }

            } catch (err) {
                console.log(
                    "Fetch Jobs Error:",
                    err.response?.data || err.message
                );
            }
        };

        fetchAdminJobs();
    }, [dispatch]);
};

export default useGetAllAdminJobs;