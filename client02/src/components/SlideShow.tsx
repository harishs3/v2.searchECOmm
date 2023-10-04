import React, { useState, useEffect, useRef } from 'react';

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
  const slideDuration = 3; // Adjust the slide duration in seconds

  const slideshowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (slideshowRef.current) {
      const slideshowElement = slideshowRef.current;
      let currentSlide = 0;

      const nextSlide = () => {
        currentSlide = (currentSlide + 1) % logoUrls.length; // Use modulo to loop through slides
        slideshowElement.style.transition = 'transform 0s'; // Disable transition for instant jump
        slideshowElement.style.transform = `translateX(-${currentSlide * 100}%)`;
        setTimeout(() => {
          slideshowElement.style.transition = `transform ${slideDuration}s ease-in-out`; // Re-enable transition
        }, 0);
      };

      let intervalId: number | null = null;

      const startSlideshow = () => {
        intervalId = window.setInterval(() => {
          nextSlide();
        }, slideDuration * 1000);
      };

      const stopSlideshow = () => {
        if (intervalId !== null) {
          clearInterval(intervalId);
        }
      };

      startSlideshow();

      // Cleanup function to stop the interval on unmount
      return () => {
        stopSlideshow();
      };
    }
  }, []); // Empty dependency array as we only want this effect to run once

  return (
    <div className="slideshow-container">
      <div ref={slideshowRef} className="slideshow">
        {logoUrls.map((logoUrl, index) => (
          <img
            key={index}
            src={logoUrl}
            alt={`Logo ${index + 1}`}
            className={`logo ${index === 0 ? 'active' : ''}`}
            style={{ left: `${100 * index}%` }}
          />
        ))}
      </div>
    </div>
  );
};

export default Slideshow;