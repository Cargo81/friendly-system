// src/components/Services.js
import React from 'react';
// import './Services.css';

const Services = () => {
  const services = [
    {
      icon: '💍',
      title: 'Wedding Photography',
      description: 'Full coverage of your wedding day from preparation to reception',
      price: 'Starting at 3,5000'
    },
    {
      icon: '📸',
      title: 'Engagement Sessions',
      description: 'Romantic pre-wedding photoshoot to celebrate your engagement',
      price: 'Starting at 10,000'
    },
    {
      icon: '👰',
      title: 'Bridal Portraits',
      description: 'Elegant individual portraits capturing the beauty of the bride',
      price: 'Starting at 13,350'
    },
    {
      icon: '🎞️',
      title: 'Photo Albums',
      description: 'Custom-designed premium photo albums to preserve your memories',
      price: 'Starting at 6400'
    }
  ];

  return (
    <section id="services" className="section services">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-price">{service.price}</div>
              <button className="btn">Learn More</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;