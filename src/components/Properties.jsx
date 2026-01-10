
import { VscSettings } from 'react-icons/vsc'
import { Link } from 'react-router-dom'
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Autoplay } from 'swiper/modules';
import { PROPERTIES } from '../constant/data';


function Properties() {
  return (
    <section>
      <div>
        <span>Your Dream Home Awaits!!!</span>
        <h2>Explore Here.....</h2>
        <div>
          <h5><span>Showing 1-9 </span> out of 3k Properties</h5>
          <Link to={'/'}>
          <VscSettings/>
          </Link>
        </div>
        {/* container */}
        <Swiper
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          600: {
            slidesPerView: 2,
            spaceBetween: 30,
          },
          1124:{
            slidesPerView: 3,
            spaceBetween: 30,
          },
          1300:{
            slidesPerView: 4,
            spaceBetween: 30,
          }
        }}
        modules={[Autoplay]}
        className="h-438 md:h-533 xl:h-422 mt-5">
          {PROPERTIES.slice(0,6)}
        <SwiperSlide>Slide 1</SwiperSlide>
        <SwiperSlide>Slide 2</SwiperSlide>
        <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
        <SwiperSlide>Slide 5</SwiperSlide>
        <SwiperSlide>Slide 6</SwiperSlide>
        <SwiperSlide>Slide 7</SwiperSlide>
        <SwiperSlide>Slide 8</SwiperSlide>
        <SwiperSlide>Slide 9</SwiperSlide>
      </Swiper>
      </div>
    </section>
  )
}

export default Properties