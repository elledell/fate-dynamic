import React from 'react';
import IndustriesHero from '../components/industries/IndustriesHero';
import IndustryGrid from '../components/industries/IndustryGrid';
import Contact from '../components/Contact'; // Re-use the contact form at the bottom

const Industries = () => {
  return (
    <div className="bg-white">
      <IndustriesHero />
      <IndustryGrid />
      
      {/* CTA Section */}
      <div className="bg-slate-900 py-16 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Don't see your industry?</h2>
        <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
          Data principles are universal. If you have spreadsheets and a desire to grow, we can help.
        </p>
        <a href="#contact" className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-500 transition-colors">
          Let's Talk Specifics
        </a>
      </div>

      <Contact />
    </div>
  );
};

export default Industries;