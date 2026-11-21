

import { setAllJobs } from '../reduxsetup/jobSlice';
import { Api_Job_End_Point } from '../utils/constant';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const useGetAllJobs = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await axios.get(
                    `${Api_Job_End_Point}/getAllJobs`,
                    {
                        withCredentials: true,
                    }
                );

                console.log("API Response:", res.data);

                if (res.data.success) {
                    dispatch(setAllJobs(res.data.jobs || []));
                }

            } catch (err) {
                console.log(
                    "Fetch Jobs Error:",
                    err.response?.data || err.message
                );
            }
        };

        fetchJobs();
    }, [dispatch]);
};

export default useGetAllJobs;
