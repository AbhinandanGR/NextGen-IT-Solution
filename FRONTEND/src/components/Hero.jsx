import React, { useState, useEffect } from 'react';
import img1 from '../assets/imgs/it1.jpg';
import img2 from '../assets/imgs/it2.jpg';
import img3 from '../assets/imgs/it3.jpg';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0); // Track the current slide

  const slides = [
    { image: img1, title: 'Empower Your Digital Presence', description: 'Professional web development and IT solutions for businesses of all sizes.' },
    { image: img2, title: 'Innovative IT Solutions', description: 'Cutting-edge technology to streamline your business processes.' },
    { image: img3, title: 'Your Trusted Technology Partner', description: 'Reliable, secure, and scalable IT services tailored to your needs.' }
  ];

  // Function to change the slide
  const updateSlide = (index) => {
    setCurrentSlide(index);
  };

  // Automatically change slides every 5 seconds
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 5000);
    return () => clearInterval(slideInterval); // Clean up the interval on unmount
  }, []);

  return (
    <section className="relative w-full flex items-center justify-between bg-gray-100 overflow-hidden" style={{ minHeight: '300px', height: 'auto' }}>
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${slide.image})`, backgroundPosition: 'center' }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
              <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 leading-tight">{slide.title}</h1>
              <p className="text-white text-xs sm:text-sm md:text-base lg:text-lg mb-4 sm:mb-6 md:mb-8 max-w-2xl">{slide.description}</p>
              <a
                href="#services"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md font-bold transition-all text-sm sm:text-base"
              >
                Explore Services
              </a>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-3 sm:bottom-4 md:bottom-5 left-1/2 transform -translate-x-1/2 flex gap-1.5 sm:gap-2">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`w-2 h-2 sm:w-3 sm:h-3 bg-gray-400 rounded-full cursor-pointer transition-all ${
              currentSlide === index ? 'bg-blue-600' : 'hover:bg-blue-600'
            }`}
            onClick={() => updateSlide(index)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Hero;
