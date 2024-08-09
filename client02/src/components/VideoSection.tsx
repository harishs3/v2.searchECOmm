import React, { useRef, useEffect } from 'react';

const VideoComponent = () => {
  // Correctly typing the ref as a HTMLVideoElement
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          videoRef.current?.play();
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.5 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  return (
    <video ref={videoRef} width="800" height="300" controls>
      <source src="balmShowcase03F.mp4" type="video/mp4" />
    </video>
  );
};

export default VideoComponent;
