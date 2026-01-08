import React from 'react';
import './Book.css';

import  ashape from '../../assets/ashape.avif';
import hobbit from '../../assets/hobbit.webp';
import petfri from '../../assets/petfri.jpg';
import swissss from '../../assets/swissss.jpeg';
import tree from '../../assets/tree.jpg';

export const Book = () => {



  const styles = [
    { img: swissss, label: "Swiss tent" },
    { img: ashape, label: "A-frame cabin" },
    { img: tree, label: "Tree house" },
    { img: petfri, label: "Pet friendly" },
    { img: hobbit, label: "Hobbit house" },
  ];


  return (
 
    
    <>
      <div className="book-container">
        <div className="overlay">
          <h1>Unlock Outdoors</h1>
          <h3>Savor nature's beauty in comfort with glamorous camping</h3>
          <div className="search-bar">
            <input type="text" placeholder="Location" />
            <input type="text" placeholder="Check-In - Check-Out" />
            <select name="guest" id="guest">
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5 Guests</option>
            </select>
            <button>Search</button>
          </div>
        </div>
      </div>

      <div className="style-section">
        <h2 className="style-heading">Choose by Style</h2>
        <div className="style-grid">
          {styles.map((item, index) => (
            <div className="style-card" key={index}>
              <img src={item.img} alt={item.label} />
              <p>{item.label}</p>
            </div>
          ))}
        </div>

      </div>
      <button className='btn'> Veiw more</button>
  </>
  );
};
  
