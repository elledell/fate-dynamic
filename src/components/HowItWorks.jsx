import React from 'react';
import { 
  Search, Hammer, Rocket, RefreshCw, ArrowRight 
} from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      id: "01",
      title: "Discovery",
      desc: "We start with a free audit. We map your data sources, identify bottlenecks, and build a high-impact roadmap.",
      icon: <Search className="w-6 h-6 text-blue-600" />
    },
    {
      id: "02",
      title: "Build",
      desc: "We clean your data and set up your dashboards. No long wait times—we aim for quick wins in the first 2 weeks.",
      icon: <Hammer className="w-6 h-6 text-blue-600" />
    },
    {
      id: "03",
      title: "Deliver",
      desc: "You get the keys. We train your team on the new tools and ensure the insights are actually being used.",
      icon: <Rocket className="w-6 h-6 text-blue-600" />
    },
    {
      id: "04",
      title: "Scale",
      desc: "We don't just leave. We transition to a support retainer to maintain data quality and add new automations.",
      icon: <RefreshCw className="w-6 h-6 text-blue-600" />
    }
  ];

  return (
    <div className="bg-white py-24 border-t border-slate-100" id="process">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">
            Our Process
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Simple. Transparent. Effective.
          </h3>
          <p className="text-lg text-slate-600">
            We hate complex consulting jargon. We have a proven 4-step process 
            to get you from messy data to automated growth.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-100 -z-10">
            {/* Animated Progress Bar */}
            <div className="h-full bg-blue-100 w-full origin-left animate-pulse"></div>
          </div>

          {steps.map((step, index) => (
            <div key={index} className="relative group">
              
              {/* Step Icon Bubble */}
              <div className="w-24 h-24 mx-auto bg-white rounded-full border-4 border-slate-50 shadow-sm flex items-center justify-center mb-6 group-hover:border-blue-100 group-hover:scale-110 transition-all duration-300 z-10 relative">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                  {/* Icon changes color on hover */}
                  <div className="text-blue-600 group-hover:text-white transition-colors duration-300">
                     {step.icon}
                  </div>
                </div>
                {/* Number Badge */}
                <div className="absolute top-0 right-0 w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold text-xs border-2 border-white">
                  {step.id}
                </div>
              </div>

              {/* Content */}
              <div className="text-center px-4">
                <h4 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {step.title}
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Mobile Arrow (Visual connector for mobile view) */}
              {index !== steps.length - 1 && (
                <div className="md:hidden flex justify-center py-6 text-slate-300">
                  <ArrowRight className="rotate-90" />
                </div>
              )}

            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <a href="#" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold leading-6 text-white transition duration-150 ease-in-out bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:border-blue-700 focus:shadow-outline-blue md:py-4 md:text-lg md:px-10 shadow-lg shadow-blue-600/20">
            Start Your Audit
            <ArrowRight className="ml-2 -mr-1 w-5 h-5" />
          </a>
        </div>

      </div>
    </div>
  );
};

export default HowItWorks;