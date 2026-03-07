import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Database, BrainCircuit, 
  Code2, Server, Globe, Cpu, BarChart3 
} from 'lucide-react';

const slides = [
  {
    url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    alt: "Data Network Global"
  },
  {
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    alt: "Data Analytics Dashboard"
  },
  {
    url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
    alt: "Team Collaboration"
  },
  {
    url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    alt: "Cybersecurity Tech"
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleScroll = (e, hash) => {
    e.preventDefault();
    const element = document.querySelector(hash);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      window.history.pushState(null, '', hash);
    }
  };

  return (
    // REMOVED -mt-20 here so it sits perfectly below the TopBar!
    <div className="relative h-screen w-full overflow-hidden bg-slate-900">
      
      {/* 1. Background Slider */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img 
            src={slide.url} 
            alt={slide.alt} 
            className="h-full w-full object-cover transform scale-105"
          />
          <div className="absolute inset-0 bg-slate-900/40 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
        </div>
      ))}

      {/* 2. Content Container (Kept pt-20 so text doesn't overlap logo) */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 pt-20 text-center sm:px-6 lg:px-8">
        
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl mb-6 drop-shadow-lg">
          Transforming Data Into <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300">
            Decisive Action
          </span>
        </h1>

        <p className="mx-auto max-w-2xl text-lg text-slate-300 mb-10 leading-relaxed drop-shadow-md">
          We help small businesses turn messy data into actionable decisions, automate operations, 
          and improve performance. Start small, scale smart.
        </p>

        {/* 3. Tech Icons Row */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
           <TechIcon icon={<Code2 size={24} />} label="Python" link="/stack" onHashClick={handleScroll} />
           <TechIcon icon={<Database size={24} />} label="SQL" link="#services" onHashClick={handleScroll} />
           <TechIcon icon={<BarChart3 size={24} />} label="Tableau" link="#services" onHashClick={handleScroll} />
           <TechIcon icon={<BrainCircuit size={24} />} label="AI Models" link="#services" onHashClick={handleScroll} />
           <TechIcon icon={<Globe size={24} />} label="React" link="/stack" onHashClick={handleScroll} />
           <TechIcon icon={<Server size={24} />} label="Cloud" link="/stack" onHashClick={handleScroll} />
        </div>

        {/* 4. CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <a
            href="#contact"
            onClick={(e) => handleScroll(e, '#contact')}
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white text-lg font-bold rounded-lg shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-1 text-center"
          >
            Get Started
          </a>
          <a
            href="#services"
            onClick={(e) => handleScroll(e, '#services')}
            className="w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/20 hover:bg-white/10 text-white text-lg font-semibold rounded-lg transition-all flex items-center justify-center gap-2 group"
          >
            Our Services
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        
        <div className="absolute bottom-10 flex gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === current ? 'w-8 bg-blue-500' : 'w-2 bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

const TechIcon = ({ icon, label, link, onHashClick }) => {
  const isRouterLink = link.startsWith('/');
  const wrapperClasses = "group relative flex items-center justify-center w-14 h-14 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] cursor-pointer";
  
  const innerContent = (
    <>
      <div className="text-slate-300 group-hover:text-blue-400 transition-colors duration-300">
        {icon}
      </div>
      <span className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-blue-300 font-mono tracking-wide">
        {label}
      </span>
    </>
  );

  if (isRouterLink) {
    return (
      <Link to={link} className={wrapperClasses}>
        {innerContent}
      </Link>
    );
  }
  
  return (
    <a href={link} onClick={(e) => onHashClick(e, link)} className={wrapperClasses}>
      {innerContent}
    </a>
  );
};

export default Hero;