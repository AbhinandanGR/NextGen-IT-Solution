import React from 'react';
import Navbar from './components/navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Technologies from './components/Technologies';
import Benefits from './components/Benefits';
import AboutUs from './components/AboutUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StatsSection from './components/StatsSection';

function App() {
  return (
    <>
      <Navbar />
      <div id="hero" style={{ scrollMarginTop: '80px' }}>
        <Hero />
      </div>
      <StatsSection/>
      <div id="services" style={{ scrollMarginTop: '80px' }}>
        <Services />
      </div>
      <div id="technologies" style={{ scrollMarginTop: '80px' }}>
        <Technologies />
      </div>
      <div id="benefits" style={{ scrollMarginTop: '80px' }}>
        <Benefits />
      </div>
      <div id="about-us" style={{ scrollMarginTop: '80px' }}>
        <AboutUs />
      </div>
      <div id="contact" style={{ scrollMarginTop: '80px' }}>
        <Contact />
      </div>
      <Footer />
    </>
  );
}

export default App;
