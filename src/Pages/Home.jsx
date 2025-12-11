import React from 'react'
import {HeroSection} from '../Components/HeroSection'
import ServicesSection from '../Components/ServicesSection'
import {Cards} from '../Components/Cards'
import Review from '../Components/Review'
import Faq from '../Components/Faq'

function Home() {
  return (
    <>
    <HeroSection />

    <ServicesSection />

    <Cards />
    
    <Review />

    <Faq  />
    </>
  )
}

export default Home