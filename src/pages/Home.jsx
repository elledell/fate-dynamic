import React from 'react';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import Solutions from '../components/Solutions';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import About from '../components/About';
import Contact from '../components/Contact'; // Import

const Home = () => {
  return (
    <div id="home" className="bg-white">
      <Hero />
      <Problem />
      <Solutions />
      <Services />
      <HowItWorks />
      <Testimonials />
      <About />
      <Contact />
      {/* Next: Footer */}
    </div>
  );
};

export default Home;