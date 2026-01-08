import React from 'react'
import './Hero.css'
import { useNavigate } from 'react-router-dom';

export const Hero = () => {
  const navigate = useNavigate();

  const handleSignupClick = () => {
    navigate("/signup");
  };

  return (
    <div className='her-sec'>
      <div className='cont'>
        <h2 className="hero-text">Culinary Sleepaway Camp for Grown-Ups!</h2>
        <h3>Summer 2035 | Lassen State Park</h3>
        <button onClick={handleSignupClick}>Signup</button>
      </div>
    </div>
  );
};
