import React from 'react';
import { Target, Lightbulb, TrendingUp, Users, ShieldCheck, Zap } from 'lucide-react';

const Philosophy = () => {
  const values = [
    {
      icon: <Target className="w-6 h-6 text-blue-600" />,
      title: "Outcomes Over Models",
      desc: "Small businesses don't care about complex code. They care about revenue, costs, and fewer mistakes. We measure success by your ROI, not our sophistication."
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      title: "AI is a Tool, Not the Product",
      desc: "Automation is useless if it solves the wrong problem. We don't force AI where simple logic works better. We use the right tool for the job."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-green-600" />,
      title: "Start Small, Scale Smart",
      desc: "We reject massive, expensive overhauls that take months to deliver. We deliver immediate value in weeks, then iterate and scale as you grow."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-indigo-600" />,
      title: "Clarity is Power",
      desc: "You can't automate a mess. We prioritize cleaning your data foundation first, giving you a 'Single Source of Truth' before building advanced models."
    }
  ];

  return (
    <div className="bg-slate-50 py-24 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">
            Our DNA
          </h2>
          <h3 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-6">
            Philosophy & Values
          </h3>
          <p className="text-lg text-slate-600 leading-relaxed">
            We are not a typical agency. We are a studio built on specific principles 
            that prioritize speed, clarity, and tangible business results.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((item, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 group"
            >
              <div className="flex items-start gap-6">
                {/* Icon Box */}
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                
                {/* Content */}
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Philosophy;