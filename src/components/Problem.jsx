import React, { useState } from 'react';
import { ArrowRight, Database, TrendingUp, Cpu, Hand } from 'lucide-react';

const Problem = () => {
  // State to handle "Tap" interaction on mobile
  const [activeCard, setActiveCard] = useState(null);

  const handleTap = (index) => {
    setActiveCard(activeCard === index ? null : index);
  };

  const problems = [
    {
      title: "Drowning in Spreadsheets",
      desc: "Your data is trapped in fragmented Excel files. Version control is a nightmare, and one wrong formula breaks everything.",
      // Image: Black woman looking stressed/overwhelmed
      image: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=2070&auto=format&fit=crop", 
      solution: "Centralized Data Foundation",
      icon: <Database className="w-8 h-8 text-green-400 mb-2" />
    },
    {
      title: "Flying Blind",
      desc: "Making critical decisions based on gut feeling because you can't see the real numbers until it's too late.",
      // Image: Black man thinking/analyzing deeply
      image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=2070&auto=format&fit=crop", 
      solution: "Real-time Dashboards",
      icon: <TrendingUp className="w-8 h-8 text-green-400 mb-2" />
    },
    {
      title: "Manual Busywork",
      desc: "Wasting hours every week on copy-pasting data, chasing invoices, and manual reporting instead of growing.",
      // Image: Black professional working intently
      image: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?q=80&w=1974&auto=format&fit=crop",
      solution: "AI Workflows",
      icon: <Cpu className="w-8 h-8 text-green-400 mb-2" />
    }
  ];

  return (
    <div id="problem" className="bg-white py-24 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-16 max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Business is Evolving. <br />
            <span className="text-slate-500">Don't Get Left Behind.</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Manual processes and messy data are the silent killers of growth. 
            Recognize the signs before they stall your business.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((item, index) => (
            <div 
              key={index} 
              className="group cursor-pointer"
              onClick={() => handleTap(index)} // Handle tap for mobile
            >
              
              {/* Image Container with Overlay */}
              <div className="relative overflow-hidden rounded-2xl h-72 mb-6 shadow-md group-hover:shadow-xl transition-all duration-300">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Dark Overlay - Visible on Hover (Desktop) OR Active State (Mobile) */}
                <div 
                  className={`absolute inset-0 bg-slate-900/90 flex flex-col items-center justify-center text-center p-6 transition-opacity duration-300
                    ${activeCard === index ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
                  `}
                >
                  {item.icon}
                  <h4 className="text-white font-bold text-lg mb-2">{item.solution}</h4>
                  <span className="inline-flex items-center text-green-400 text-sm font-semibold">
                    View Solution <ArrowRight size={14} className="ml-1" />
                  </span>
                </div>
                
                {/* Mobile Hint (Optional: Shows a tiny indicator to tap) */}
                <div className={`absolute bottom-3 right-3 bg-black/50 p-1.5 rounded-full backdrop-blur-sm md:hidden ${activeCard === index ? 'opacity-0' : 'opacity-100'}`}>
                   <Hand size={16} className="text-white/80" />
                </div>
              </div>

              {/* Text Content */}
              <div className="text-center md:text-left">
                <h3 className={`text-xl font-bold mb-2 transition-colors ${activeCard === index ? 'text-blue-600' : 'text-slate-900 group-hover:text-blue-600'}`}>
                  {item.title}
                </h3>
                <p className="text-slate-600 text-base leading-relaxed">
                  {item.desc}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Problem;