import React from 'react';
import './Image.css';

import camp1 from '../../assets/camp1.jpg';
import camp2 from '../../assets/camp2.jpg';
import camp3 from '../../assets/camp3.webp';
import camp4 from '../../assets/camp4.jpeg';
import camp5 from '../../assets/camp5.webp';
import camp6 from '../../assets/camp6.jpeg';
import camp7 from '../../assets/camp7.jpeg';
import camp8 from '../../assets/camp8.jpg';
import camp9 from '../../assets/camp9.jpg';

export const Image = () => {
  const images = [camp1, camp2, camp3, camp4, camp5, camp6, camp7, camp8, camp9];

  return (
    <div className="img-sec">
      <h1>Campus Life Gallery</h1>
      <div className="img-grid">
        {images.map((src, index) => (
          <div key={index} className="img-wrapper">
            <img className="img-img" src={src} alt={`camp${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};
