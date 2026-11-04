import React from 'react'
import Navbar from './shared/Navbar'
import HeroSection from './HeroSection'
import CategoryCrousual from './CategoryCrousual'
import LatestJobs from './LatestJobs'
import Footer from './Footer'

const Home = () => {
  return (
    <div>
    <Navbar/>
    <HeroSection/>
    <CategoryCrousual/>
    <LatestJobs/>
    <Footer/>
    </div>
  )
}

export default Home