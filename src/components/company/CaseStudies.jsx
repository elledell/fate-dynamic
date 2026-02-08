import React from 'react';
import { ArrowRight, TrendingUp, Clock, DollarSign } from 'lucide-react';

const CaseStudies = () => {
  const studies = [
    {
      category: "Retail & Chains",
      title: "Optimizing Inventory for a 3-Location Retailer",
      problem: "The client was using fragmented spreadsheets for each store. They had no real-time view of stock, leading to over-ordering and dead stock.",
      solution: "We built a centralized SQL database and a Metabase dashboard to track inventory across all locations in real-time.",
      outcome: "Reduced dead stock by 20% in the first 3 months.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
      stat: "20% Savings"
    },
    {
      category: "Logistics",
      title: "Route Analytics for Last-Mile Delivery",
      problem: "Drivers were choosing their own routes, leading to high fuel costs and inconsistent delivery times.",
      solution: "We implemented a route optimization script using Python that automatically generates the most efficient daily paths.",
      outcome: "Cut fuel costs by 15% and increased daily deliveries per driver.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
      stat: "15% Fuel Cut"
    },
    {
      category: "Healthcare",
      title: "Automating Patient Appointment Reminders",
      problem: "A busy clinic was losing revenue due to a 25% 'no-show' rate and manual follow-up calls took 10 hours/week.",
      solution: "We deployed an n8n workflow that sends automated WhatsApp/SMS reminders and updates the schedule instantly.",
      outcome: "Reduced no-shows by 40% and saved front-desk staff 10 hours weekly.",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
      stat: "40% Less No-Shows"
    }
  ];

  return (
    <div className="bg-white py-24 border-t border-slate-100" id="case-studies">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">
            Proven Results
          </h2>
          <h3 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            See Fate Dynamics in Action
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {studies.map((study, index) => (
            <div key={index} className="flex flex-col bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl hover:border-blue-200 transition-all duration-300 group">
              
              {/* Image Header */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={study.image} 
                  alt={study.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600 shadow-sm">
                  {study.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {study.title}
                </h4>

                <div className="space-y-4 mb-8 flex-grow">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">The Problem</span>
                    <p className="text-sm text-slate-600 mt-1">{study.problem}</p>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">The Solution</span>
                    <p className="text-sm text-slate-600 mt-1">{study.solution}</p>
                  </div>
                </div>

                {/* Outcome Badge */}
                <div className="mt-auto pt-6 border-t border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-green-600 font-bold">
                    <TrendingUp size={18} />
                    {study.stat}
                  </div>
                  <button className="text-slate-400 hover:text-blue-600 transition-colors">
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default CaseStudies;