// src/components/Gallery.js
import React, { useState } from 'react';
// import './Gallery.css';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const galleryItems = [
    {
      id: 1,
      category: 'wedding',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      title: 'Romantic Beach Wedding'
    },
    {
      id: 2,
      category: 'engagement',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      title: 'Sunset Engagement'
    },
    {
      id: 3,
      category: 'portrait',
      image: 'https://images.unsplash.com/photo-1537633552985-df8f9132c6c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      title: 'Bridal Portrait'
    },
    {
      id: 4,
      category: 'wedding',
      image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      title: 'Garden Celebration'
    },
    {
      id: 5,
      category: 'engagement',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      title: 'Urban Love Story'
    },
    {
      id: 6,
      category: 'portrait',
      image: 'https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      title: 'Couple Portrait'
    }
  ];

  const filteredItems = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <h2 className="section-title">Our Gallery</h2>
        
        <div className="gallery-filters">
          <button 
            className={activeFilter === 'all' ? 'active' : ''}
            onClick={() => setActiveFilter('all')}
          >
            All
          </button>
          <button 
            className={activeFilter === 'wedding' ? 'active' : ''}
            onClick={() => setActiveFilter('wedding')}
          >
            Wedding
          </button>
          <button 
            className={activeFilter === 'engagement' ? 'active' : ''}
            onClick={() => setActiveFilter('engagement')}
          >
            Engagement
          </button>
          <button 
            className={activeFilter === 'portrait' ? 'active' : ''}
            onClick={() => setActiveFilter('portrait')}
          >
            Portrait
          </button>
        </div>

        <div className="gallery-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="gallery-item">
              <img src={item.image} alt={item.title} />
              <div className="gallery-overlay">
                <h4>{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;