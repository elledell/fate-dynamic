import React from 'react';
import StackHero from '../components/stack/StackHero';
import TechGrid from '../components/stack/TechGrid';
import StackPhilosophy from '../components/stack/StackPhilosophy';
import Contact from '../components/Contact'; // Re-use contact

const OurStack = () => {
  return (
    <div className="bg-white">
      <StackHero />
      <TechGrid />
      <StackPhilosophy />
      
      {/* Mini CTA */}
      <div className="bg-slate-900 py-16 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Build with the best.</h2>
        <p className="text-slate-400 mb-8">
          Ready to deploy this technology for your business?
        </p>
        <a href="#contact" className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-500 transition-colors">
          Start a Project
        </a>
      </div>
      
      <Contact />
    </div>
  );
};

export default OurStack;