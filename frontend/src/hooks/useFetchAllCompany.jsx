
import { setCompanies } from '../reduxsetup/companySlice';
import { Company_Api_End_Point } from '../utils/constant';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const useFetchAllCompany = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchAllCompany = async () => {
            try {
                console.log("API URL:", `${Company_Api_End_Point}/allCompanies`);

                const res = await axios.get(
                    `${Company_Api_End_Point}/allCompanies`,
                    {
                        withCredentials: true,
                    }
                );

                console.log("Company API Response:", res.data);

                if (res.data.success) {
                   dispatch(setCompanies(res.data.companies || []));
                }

            } catch (err) {
                console.log("Fetch Company Error:", err);
                console.log("Error Response:", err.response?.data);
            }
        };

        fetchAllCompany();

    }, [dispatch]);
};

export default useFetchAllCompany;
