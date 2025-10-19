// src/App.js
import React from 'react';
import './Wedding/App.css';
import Header from './Wedding/Header';
import Hero from './Wedding/Hero';
import About from './Wedding/About';
import Gallery from './Wedding/Gallery';
import Service from './Wedding/Service';
import Contact from './Wedding/Contact';
import Footer from './Wedding/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Gallery />
      <Service />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;