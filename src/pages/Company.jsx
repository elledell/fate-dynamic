import React from 'react';
import CompanyHero from '../components/company/CompanyHero';
import WhoWeAre from '../components/company/WhoWeAre';
import Philosophy from '../components/company/Philosophy';
import CaseStudies from '../components/company/CaseStudies';
import BlogPreview from '../components/company/BlogPreview'; // Import
import Careers from '../components/company/Careers';

const Company = () => {
  return (
    <div className="bg-white">
      <CompanyHero />
      <WhoWeAre />
      <Philosophy />
      <CaseStudies />
      <BlogPreview /> {/* Added here */}
      <Careers />
    </div>
  );
};

export default Company;