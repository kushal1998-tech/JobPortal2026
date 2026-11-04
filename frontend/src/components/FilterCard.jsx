
import React from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Label } from './ui/label'

const FilterCard = () => {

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

    return (
        <div className='w-full bg-white p-3 rounded-md'>
            <h1 className='font-bold text-lg'>Filter Jobs</h1>
            <hr className='mt-3' />

            <RadioGroup>
                {
                    filterJobData.map((item, index) => (
                        <div key={index}>
                            <h1>{item.FilterType}</h1>

                            {
                                item.arr.map((data, index) => {
                                    const id = `${item.FilterType}-${index}`

                                    return (
                                        <div className='flex items-center space-x-2 m-2'>

                                            <RadioGroupItem value={data}  />

                                            <Label >{data}</Label>

                                        </div>
                                    )
                                })
                            }
                        </div>
                    ))
                }
            </RadioGroup>
        </div>
    )
}

export default FilterCard
