
import React from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel'
import { Button } from './ui/button'
import { setSearchQuery } from '../reduxsetup/jobSlice'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'


const category = [
    "Java FullStack Developer",
    "Java Backend Developer",
    "Mearn FullStack Developer",
    "Data Science",
    "Machine Learning",
    "Gen Ai Developer"
]

const CategoryCrousual = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()
     const searchJobHandler = (query) => {
        console.log("Searching for jobs with query:", query)
        dispatch(setSearchQuery(query))
        navigate("/browse")
      }
    return (
        <div>
            <Carousel className='w-full max-w-xl mx-auto my-20'>
                <CarouselContent>

                    {
                        category.map((cat, index) => (
                            <CarouselItem key={index} className='md:basis-1/2 lg:basis-1/3'>
                                <Button onClick={() => searchJobHandler(cat)} variant='outline' className='rounded-full'>
                                    {cat}
                                </Button>
                            </CarouselItem>
                        ))
                    }

                </CarouselContent>

                <CarouselPrevious />
                <CarouselNext />

            </Carousel>
        </div>
    )
}

export default CategoryCrousual
