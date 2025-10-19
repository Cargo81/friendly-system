// src/components/Hero.js
import React from 'react';
// import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Capturing Your Eternal Love Story</h1>
        <p className="hero-subtitle">
          Beautiful wedding photography that tells your unique story with elegance and emotion
        </p>
        <div className="hero-buttons">
          <a href="#gallery" className="btn btn-primary">View Gallery</a>
          <a href="#contact" className="btn btn-secondary">Get in Touch</a>
        </div>
      </div>
      <div className="hero-overlay"></div>
    </section>
  );
};

export default Hero;