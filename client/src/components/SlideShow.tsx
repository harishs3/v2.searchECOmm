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
        currentSlide++;
        if (currentSlide >= logoUrls.length) {
          currentSlide = 0;
        }
        slideshowElement.style.setProperty('--logo-index', `${currentSlide}`);
        slideshowElement.style.transform = `translateX(-${currentSlide * 100}%)`;
      };

      const rotateLogo = (logo: HTMLImageElement) => {
        logo.classList.add('rotating');
        setTimeout(() => {
          logo.classList.remove('rotating');
        }, slideDuration * 1000);
      };

      let intervalId: number | null = null;

      const startSlideshow = () => {
        intervalId = window.setInterval(() => {
          nextSlide();
          const logos = slideshowElement.querySelectorAll('.logo');
          rotateLogo(logos[currentSlide] as HTMLImageElement);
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
  }, [logoUrls]);

  return (
    <div className="slideshow-container">
      <div ref={slideshowRef} className="slideshow">
        {logoUrls.map((logoUrl, index) => (
          <img
            key={index}
            src={logoUrl}
            alt={`Logo ${index + 1}`}
            className={`logo ${index === 0 ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Slideshow