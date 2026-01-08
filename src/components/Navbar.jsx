import React from 'react'
import './Navbar.css'
import { NavLink } from 'react-router-dom';  // ✅ REQUIRED

export const Navbar = () => {
  return (
    <div className="navbar">
        <h2 className="logo"><span>Cookin's</span> Camp</h2>
      <div className="nav-links">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/things">Things</NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </div>
  )
}
