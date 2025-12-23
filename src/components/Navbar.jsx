import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar({containerStyles}) {
  return (
    <nav className={`${containerStyles}`}>
      <NavLink to={'/'}>
      Home
      </NavLink>
      <NavLink to={'/'}>
      Listing
      </NavLink>
      <NavLink to={'/'}>
      Contact
      </NavLink>
      <NavLink to={'/'}>
      Add Property
      </NavLink>
    </nav>
  )
}

export default Navbar