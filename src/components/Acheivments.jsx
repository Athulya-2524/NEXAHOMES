import React from 'react'
import { FaStar } from 'react-icons/fa'

function Acheivments() {
  return (
    <section className="w-full flex flex-col md:flex-row my-5 pt-3 pb-2">
  {/* LEFT GREEN SECTION */}
  <div className="w-full h-100 md:w-3/4 bg-teal-700 text-white px-8 md:px-16 py-12">
    <h2 className="text-4xl md:text-5xl font-bold mb-4 my-10">
      Our Achievements
    </h2>

    <p className="text-lg text-teal-100 max-w-2xl mb-10">
      With a deep understanding of the market and a customer-first approach, we continue to turn property dreams into reality through trusted partnerships and smart decision-making.

    </p>

    {/* STATS */}
    <div className="flex flex-wrap gap-10">
      <div>
        <h3 className="text-4xl font-bold">12k+</h3>
        <p className="text-m text-teal-100 mt-1">Happy Clients</p>
      </div>

      <div>
        <h3 className="text-4xl font-bold">3k+</h3>
        <p className="text-m text-teal-100 mt-1">Different Cities</p>
      </div>

      <div>
        <h3 className="text-4xl font-bold">43k+</h3>
        <p className="text-m text-teal-100 mt-1">Projects Completed</p>
      </div>
    </div>
  </div>

  {/* RIGHT LIGHT SECTION */}
  <div className="w-full md:w-1/4 bg-lime-100 flex items-center justify-center px-6 py-12">
    <div className=" my-10 flex flex-col items-center gap-4">
      <div className="mb-5 w-12 h-12 flex items-center justify-center rounded-full border border-gray-700">
        <FaStar className='text-yellow-500 text-2xl'/>
      </div>

      <p className="mb-4 text-lg text-gray-700 text-center leading-relaxed md:rotate-0 md:text-left">
        Driven by trust, experience, and innovation, we strive to create lasting value for every client through every property journey.

      </p>
    </div>
  </div>
</section>

  )
}

export default Acheivments