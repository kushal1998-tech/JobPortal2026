
import { Api_Application_End_Point } from '../utils/constant';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { setAllAppliedJobs } from '../reduxsetup/jobSlice';

const useGetAppliedJobs = () => {

    const disPatch = useDispatch()

    useEffect(() => {
        const fetchAllAppliedJobs = async () => {
            try {

                const res = await axios.get(`${Api_Application_End_Point}/getAppliedJobs`, { withCredentials: true })
                console.log(res.data)

                if (res.data.success) {
                    disPatch(setAllAppliedJobs(res.data.application))
                }
            }
            catch (error) {
                console.log(error)
            }
        }

        fetchAllAppliedJobs()

    }, [disPatch])
}

export default useGetAppliedJobs
