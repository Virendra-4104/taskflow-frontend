import React from 'react'
import Navbar from '../component/Navbar'
import Hero from '../section/Hero'
import Feature from '../section/Feature'
import HowItWork from '../section/HowItWork'
import FAQ from '../section/FAQ'
import Conversion from '../section/Conversion'
import Footer from '../component/Footer'

const Landing = () => {
  return (
    <>
      <main className='px-3 w-full pt-15 sm:px-6 lg:px-25'>
        <Hero />
        <Feature />
        <HowItWork />
        <FAQ />
        <Conversion />
      </main>
    </>
  )
}

export default Landing
