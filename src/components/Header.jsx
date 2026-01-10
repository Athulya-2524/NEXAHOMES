import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import { MdMenu,MdClose } from 'react-icons/md'
import { LuUserRound } from 'react-icons/lu'

function Header() {

    const [active, setActive] = useState(false)
    const [menuOpened, setMenuOpened] = useState(false)

    const toggleMenu = ()=>{
        setMenuOpened((prev)=> !prev)
    }

    useEffect(()=>{
        const handleScroll = ()=>{
            if(window.scrollY > 0){
                // close the menu if open when scroll occurs
                if(menuOpened){
                    setMenuOpened(false)
                }
            }
            // detect scroll
            setActive(window.scrollY > 30)
        }
        window.addEventListener("scroll",handleScroll)
        // clean up the event listener when component unmounts
        return()=>{
                    window.removeEventListener("scroll",handleScroll)

        }
    }, [menuOpened])

  return (
    <header className={`${active ? "py-1 bg-gray shdow-md" : "py-2"} fixed top-0 left-0 right-0 z-50 bg-white py-3 `}>
        {/* Container */}
            <div className='max-w-7xl mx-auto px-6 flex items-center justify-between'>
                {/* logo */}
                <div>
                    <Link to={'/'}>
                    <img className='h-25' src="https://png.pngtree.com/png-clipart/20220220/original/pngtree-house-property-logo-with-hand-and-real-estate-buildings-png-image_7271247.png" alt="logo" /></Link>
                </div>
                {/* NAVBAR */}
                <div className='md:flex gap-8 text-black font-medium '>
                    {/* desktop */}
                    <Navbar containerStyles={"hidden xl:flex flex items-center gap-36 md:text-lg lg:text-lg"} />
                    {/* mobile */}
                    <Navbar containerStyles={`${menuOpened ? "flex items-start flex-col gap-y-8 capitalize fixed top-20 right-8 p-12 bg-white shadow-md rounded-2xl w-64 transition-all duration-300 z-50":"flex items-start flex-col gap-y-8 capitalize fixed top-20 -right-[100%] p-12 bg-white shadow-md rounded-2xl w-64 transition-all duration-300"}`}/>
                </div>
                {/* buttons */}
                <div className="flex items-center gap-3">

  {/* Mobile Menu Icon */}
  <button
    className="md:hidden text-2xl cursor-pointer"
    onClick={toggleMenu}>
    {menuOpened ? <MdClose /> : <MdMenu />}
  </button>

  {/* Login Button */}
  <button className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full">
    <LuUserRound className="text-lg" />
    <span>Login / Register</span>
  </button>

</div>
                
            </div>
    </header>
  )
}

export default Header