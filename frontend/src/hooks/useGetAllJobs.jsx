

import { setAllJobs } from '../reduxsetup/jobSlice';
import { Api_Job_End_Point } from '../utils/constant';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const useGetAllJobs = () => {
    const { searchQuery } = useSelector(state => state.job);
   console.log("Search Query:", searchQuery); // Log the search query to verify its value
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await axios.get(
                    //after api call we are getting the data using query mean when i am search the data then it will be comes according to the query and if i am not search then it will be comes all the job according to input query
                    `${Api_Job_End_Point}/getAllJobs?keyword=${searchQuery}`,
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
