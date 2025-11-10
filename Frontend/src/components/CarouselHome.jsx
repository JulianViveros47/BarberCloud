import React, { useEffect, useState, useRef } from 'react';
import '../styles/carouselHome.css';
import barberCloudImage from '../assets/images/BarberCloud.jpg';

const images = [
  barberCloudImage, // Imagen local de BarberCloud
  // URLs públicas de alta resolución (4K) para pruebas; pueden reemplazarse por assets locales
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=3840&q=80',
  'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=3840&q=80',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=3840&q=80',
  'https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?auto=format&fit=crop&w=3840&q=80',
];

const CarouselHome = ({ interval = 5000 }) => {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    start();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const start = () => {
    stop();
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
  };

  const stop = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const goTo = (i) => {
    setIndex(i);
    start();
  };

  return (
    <section className="carousel-home" aria-roledescription="carousel">
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
        onMouseEnter={stop}
        onMouseLeave={start}
      >
        {images.map((src, i) => (
          <div className="carousel-slide" key={i}>
            <img src={src} alt={`Slide ${i + 1}`} loading="lazy" />
          </div>
        ))}
      </div>

      <div className="carousel-dots" aria-hidden>
        {images.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === index ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Ir a la imagen ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default CarouselHome;
