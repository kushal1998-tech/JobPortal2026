
import React, { useState, useEffect } from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Label } from './ui/label'
import { useDispatch } from 'react-redux';
import { setSearchQuery } from '../reduxsetup/jobSlice';


 const filterJobData = [
        {
            FilterType: "location",
            arr: ["hydrabad", "delhi", "banglore", "indore", "Bhopal", "Noida"]
        },
        {
            FilterType: "Industry",
            arr: ["Frontend development", "backend", "data science", "full stack Java developer", "Noida"]
        },
        {
            FilterType: "sallary",
            arr: ["0-50k", "50-1lac", "1-20 lac", "20-25lac"]
        },
    ]

const FilterCard = () => {

    const [selectedValue, setSelectedValue] = useState("");

    const dispatch = useDispatch();

    const changeHandler = (value) => {
        setSelectedValue(value)
    }

    useEffect(() => {
        console.log("Selected Value:", selectedValue);
        dispatch(setSearchQuery(selectedValue))

    }, [selectedValue, dispatch])

    return (
        <div className='w-full bg-white p-3 rounded-md'>
            <h1 className='font-bold text-lg'>Filter Jobs</h1>
            <hr className='mt-3' />

            {
                filterJobData.map((item, index) => (
                    <div key={index} className='my-4'>

                        <h1>{item.FilterType}</h1>

                        <RadioGroup
                            value={selectedValue}
                            onValueChange={changeHandler}
                        >
                            {
                                item.arr.map((data, idx) => {
                                    const id = `${item.FilterType}-${idx}`
                                    console.log(`Radio Button ID: ${id}`);
                                    return (
                                        <div key={id} className='flex items-center space-x-2 m-2'>

                                            <RadioGroupItem value={data} id={id} />

                                            <Label htmlFor={id}>{data}</Label>

                                        </div>
                                    )
                                })
                            }
                        </RadioGroup>
                    </div>
                ))
            }
        </div>
    )
}

export default FilterCard