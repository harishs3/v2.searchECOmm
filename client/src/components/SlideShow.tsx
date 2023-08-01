import React, { useState, useEffect } from 'react';

const logoUrls = [
  '/logo1.png',
  '/logo2.png',
  '/logo3.png',
  '/logo4.png',
  '/logo5.png',
  '/logo6.png',
  '/logo7.png',
  '/logo8.png',
  '/logo9.png',
  '/logo10.png',
  '/logo11.png',
  '/logo12.png',
  '/logo13.png',
  '/logo14.png',
  '/logo15.png',
  '/logo16.png',

  // Add more logo URLs as needed
];


const Slideshow = () => {
  return (
    <div className="slideshow-container">
      <div className="slideshow">
        {logoUrls.map((logoUrl, index) => (
          <img key={index} src={logoUrl} alt={`Logo ${index + 1}`} className="logo" />
        ))}
      </div>
    </div>
  );
};

export default Slideshow