import React from 'react'
import { FaStar } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="relative bg-white pt-48 pb-20 mt-30 my-2">


 {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center w-full h-full"
    style={{
      backgroundImage:
        "url('http://pluspng.com/img-png/house-png-house-png-2880.png')",
    }}
  />

  {/* Optional Overlay (for readability) */}
  <div className="absolute inset-0 bg-black/10" />

  <div className="relative  max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

    {/* LEFT SIDE */}
    <div>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
        Discover Your Dream <br /> Property With Us
      </h1>

      <p className="mt-6 max-w-md">
        Discover a seamless experience where we connect you with the right
        homes, trusted sellers, and smart property solutions designed to
        match your lifestyle and goals.
      </p>

      {/* button */}
      <div className="mt-8 flex items-center gap-4 leading-tight">
        <span className="bg-white px-4 py-2 rounded-full text-sm shadow text-gray-400">
          <span className='font-bold cursor-text'>10% Off </span>
          on your First Property
        </span>
        <Link to={'/listing'} className="bg-black text-white px-6 py-2 rounded-full cursor-pointer">
          Explore
        </Link>
      </div>

      {/* USERS */}
      <div className="mt-8 flex items-center gap-4">
        <div className="flex -space-x-3">
          <img className="w-10 h-10 rounded-full border-2 border-white" src="https://tse1.mm.bing.net/th/id/OIP.GE6MMIFJI4DhvNk-7CngLQHaHe?pid=Api&P=0&h=180" />
          <img className="w-10 h-10 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/men/32.jpg" />
          <img className="w-10 h-10 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/women/44.jpg" />
          <img className="w-10 h-10 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/men/46.jpg" />
          <div className="w-10 h-10 rounded-full bg-black text-white text-xs flex items-center justify-center border-2 border-white">
            210k+
          </div>
        </div>
        <p className="text-sm">
          People successfully got their dream homes
        </p>
      </div>

      {/* REVIEWS */}
      <div className="mt-4 flex items-center gap-2">
        <span className="flex gap-1 text-yellow-400"><FaStar/>
        <FaStar/>
        <FaStar/>
        <FaStar/>
        <FaStar/></span>
        <span className="text-sm">
          <strong>127k </strong> Excellent Reviews
        </span>
      </div>
    </div>

    {/* RIGHT SIDE IMAGE */}
    {/* <div
  className=" w-170 h-150 rounded-xl bg-no-repeat bg-cover bg-center"
  style={{
    backgroundImage:
      "url('https://pngpix.com/images/hd/modern-houses-png-ybf7-p7y6vgyghbm34kzo.jpg')",
  }}
></div> */}

  </div>
</section>

  )
}

export default Hero