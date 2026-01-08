import React from 'react';
import './About.css';
import food from '../../assets/food.jpg';
import { useNavigate } from 'react-router-dom';

export const About = () => {
  const navigate = useNavigate();

  const handleSignupClick = () => {
    navigate("/book"); // or "/signup" if that's what you meant
  };

  return (
    <div className='about-sec'>
      <div className='about-left'>
        <h1 className='about-h1'>History of Cookin’ Camp</h1>
        <p>
          Camping, as we know it today, is a popular outdoor activity where people stay in tents or temporary shelters to enjoy nature.
          But the idea of living outdoors is actually very old. Humans have lived in tents for thousands of years — not for fun, but for survival, travel, or war.
          <br /><br />
          Modern recreational camping started in the late 19th century in the UK and US. Thomas Hiram Holding, author of "The Camper's Handbook" (1908),
          is known as the father of modern camping.
        </p>

        <button onClick={handleSignupClick}>Book a Camp</button>
      </div>

      <div className='about-right'>
        <img
          src={food}
          alt="camp food"
          style={{ borderRadius: '10px', height: '400px' }}
        />
      </div>
    </div>
  );
};
