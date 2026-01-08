import React from 'react'
import './signup.css'
import { NavLink } from 'react-router-dom'
export const Signup = () => {
  return (
      <div className="signup">
      <h1>Signup</h1>
      <form className="signup-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
       
        <button type="submit">Register</button>
      </form>

      <h2>
        <NavLink to="/forgot-password">Forgot Password?</NavLink>
      </h2>
      <h2>
        Need a new Account? <NavLink to="/signup">Sign Up</NavLink>
      </h2>
    </div>
  )
}
