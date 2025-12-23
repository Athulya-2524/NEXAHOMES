import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import { MdMenu,MdClose } from 'react-icons/md'
import { LuUserRound } from 'react-icons/lu'

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#EEF3C8] py-3">
        {/* Container */}
            <div className='max-w-7xl mx-auto px-6 flex items-center justify-between'>
                {/* logo */}
                <div>
                    <Link to={'/'}>
                    <img className='h-25' src="https://png.pngtree.com/png-clipart/20220220/original/pngtree-house-property-logo-with-hand-and-real-estate-buildings-png-image_7271247.png" alt="logo" /></Link>
                </div>
                {/* NAVBAR */}
                <div className='md:flex gap-8 text-gray-700 font-medium'>
                    {/* desktop */}
                    <Navbar containerStyles={"hidden xl:flex"} />
                </div>
                {/* buttons */}
                <div className='flex items-center gap-4'>
                    <MdMenu/>
                    <MdClose/>
                    <button className='md:flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full'>
                        <LuUserRound className="text-lg"/>
                        <span>Login</span>
                    </button>
                    
                </div>
            </div>
    </header>
  )
}

export default Header