import { setSingleCompany } from '../reduxsetup/companySlice';
import { setAllJobs } from '../reduxsetup/jobSlice';
import { Api_Job_End_Point, Company_Api_End_Point } from '../utils/constant';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';

const useGetSingleCompany = () => {
    const dispatch = useDispatch();
    const params=useParams()
    const companyId=params.id

    useEffect(() => {
        const fetchSingleCompany= async () => {
            try {
                const res = await axios.get(
                    `${Company_Api_End_Point}/getCompany/${companyId}`,
                    {
                        withCredentials: true,
                    }
                );

                console.log("API Response:", res.data);

                if (res.data.success) {
                    dispatch(setSingleCompany(res.data.company || []));
                }

            } catch (err) {
                console.log(
                    "Fetch Jobs Error:",
                    err.response?.data || err.message
                );
            }
        };

        fetchSingleCompany();
    }, [companyId,dispatch]);
};

export default useGetSingleCompany;
