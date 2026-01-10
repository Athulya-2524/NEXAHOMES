import React from 'react'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Acheivments from '../components/Acheivments'
import Properties from '../components/Properties'
import About from '../components/About'
import Testimonials from '../components/Testimonials'

function Home() {
  return (
    <main className='mx-auto max-w-[1440px] bg-gradient-to-r from-primary via-white to-white'>
      <Hero/>
      <Features/>
      <Acheivments/>
      <Properties/>
      <About/>
      <Testimonials/>
      
    </main>
  )
}

export default Home