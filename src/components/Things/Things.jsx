import React from 'react'
import './Things.css'
import ckbonfire from '../../assets/ckbonfire.jpg';
import hiking from '../../assets/hiking.jpg';
import campfire from '../../assets/campfire.jpg';

export const Things = () => {
  return (
    <div className='thing-sec'>
      <div>
        <h1>What to Expect</h1>
        <h4>Here are the best things to do during camping</h4>

        <div className='thing-image'>
          <div className="activity">
            <img src={ckbonfire} alt="bonfire" />
            <p>Cooking</p>
          </div>
          <div className="activity">
            <img src={hiking} alt="hiking" />
            <p>Hiking</p>
          </div>
          <div className="activity">
            <img src={campfire} alt="campfire" />
            <p>Campfire</p>
          </div>
        </div>
      </div>
    </div>
  )
}
