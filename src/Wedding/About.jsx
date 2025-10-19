// src/components/About.js
import React from 'react';
// import './About.css';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">Our Story</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Creating Timeless Memories</h3>
            <p>
              With over a decade of experience in wedding photography, we specialize in 
              capturing the most precious moments of your special day. Our approach combines 
              artistic vision with genuine emotion to create photographs that tell your 
              unique love story.
            </p>
            <p>
              We believe that every couple has a beautiful story to tell, and we're passionate 
              about preserving those moments in the most authentic and beautiful way possible.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h4>500+</h4>
                <p>Weddings Captured</p>
              </div>
              <div className="stat">
                <h4>05+</h4>
                <p>Years Experience</p>
              </div>
              <div className="stat">
                <h4>50+</h4>
                <p>Awards Won</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Photographer at work" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;