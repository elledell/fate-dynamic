import React from 'react';
import { Database, TrendingUp, Cpu, CheckCircle2 } from 'lucide-react';

const Solutions = () => {
  const solutions = [
    {
      title: "Data Foundation",
      desc: "We don't guess; we audit. We clean, standardize, and centralize your messy spreadsheets into a single source of truth.",
      icon: <Database className="w-6 h-6 text-blue-400" />,
      step: "01"
    },
    {
      title: "Decision Intelligence",
      desc: "Stop flying blind. We build interactive dashboards that visualize revenue, churn, and inventory in real-time.",
      icon: <TrendingUp className="w-6 h-6 text-blue-400" />,
      step: "02"
    },
    {
      title: "Automation & AI",
      desc: "Scale without burnout. We build custom bots to handle invoicing, alerts, and repetitive data entry automatically.",
      icon: <Cpu className="w-6 h-6 text-blue-400" />,
      step: "03"
    }
  ];

  return (
    <div id="solutions" className="relative py-24 bg-slate-900 overflow-hidden isolate">
      
      {/* ==============================
          BACKGROUND IMAGE & ANIMATION
      ============================== */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Animated Image Layer */}
        <img 
          src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2232&auto=format&fit=crop" 
          alt="Abstract Data Background" 
          className="absolute inset-0 h-full w-full object-cover opacity-20 animate-pulse scale-110 duration-[10000ms]"
          style={{ animationDuration: '8s' }} // Slow down the pulse
        />
        
        {/* Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-900/80 to-slate-950/90"></div>
        
        {/* Optional Blue Glow Blob */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full mix-blend-screen"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-blue-500 font-semibold tracking-wide uppercase text-sm mb-3">
            The Fate Dynamics Way
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Comprehensive Solutions
          </h3>
          <p className="text-slate-300 text-lg">
            We move you from chaos to clarity in three structured steps.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          
          {/* Vertical Center Line (Desktop) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/0 via-blue-500 to-blue-500/0 md:-translate-x-1/2 opacity-50"></div>

          <div className="space-y-12 md:space-y-24">
            {solutions.map((item, index) => (
              <div key={index} className={`relative flex items-center md:justify-between ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                
                {/* Center Dot (Glowing) */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-4 border-slate-900 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)] transform -translate-x-1.5 md:-translate-x-1/2 z-10 mt-1.5 md:mt-0"></div>

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 md:w-[45%] group perspective`}>
                  <div className="relative p-8 bg-slate-800/40 backdrop-blur-md border border-slate-700/50 rounded-2xl hover:border-blue-500/50 hover:bg-slate-800/60 transition-all duration-500 shadow-xl group-hover:shadow-blue-900/20 group-hover:-translate-y-1">
                    
                    {/* Step Number Background */}
                    <div className="absolute -top-6 -right-6 text-9xl font-bold text-white/5 pointer-events-none select-none font-mono">
                      {item.step}
                    </div>

                    {/* Icon & Title */}
                    <div className="relative flex items-center gap-4 mb-4">
                      <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 group-hover:text-white group-hover:bg-blue-600 transition-colors duration-300">
                        {item.icon}
                      </div>
                      <h4 className="text-xl font-bold text-white">
                        {item.title}
                      </h4>
                    </div>

                    {/* Description */}
                    <p className="relative text-slate-400 leading-relaxed group-hover:text-slate-200 transition-colors">
                      {item.desc}
                    </p>

                    {/* Feature List */}
                    <div className="relative mt-6 pt-6 border-t border-white/5 flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-300 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/10">
                        <CheckCircle2 size={12} /> {index === 0 ? 'Audit' : index === 1 ? 'Visualize' : 'Automate'}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-300 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/10">
                        <CheckCircle2 size={12} /> {index === 0 ? 'Clean' : index === 1 ? 'Forecast' : 'Scale'}
                      </span>
                    </div>

                  </div>
                </div>

                {/* Empty Spacer for the other side of the timeline (Desktop only) */}
                <div className="hidden md:block md:w-[45%]"></div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};

export default Solutions;