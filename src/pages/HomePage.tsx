import React from 'react';
import Hero from '../components/Hero';
import Conferences from '../components/Conferences';
import Services from '../components/Services';
import About from '../components/About';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Conferences />
      <Services />
      <About />
      <Contact />
    </>
  );
}
