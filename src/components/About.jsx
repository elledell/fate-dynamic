import React from 'react';
import { Target, Lightbulb, TrendingUp, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-slate-50 py-24 border-t border-slate-200" id="about">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* COLUMN 1: Mission & Story (Width: 5/12) */}
          <div className="lg:col-span-5">
            <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">
              Who We Are
            </h2>
            <h3 className="text-3xl font-bold text-slate-900 mb-6">
              About Fate Dynamics
            </h3>
            <div className="prose prose-slate text-slate-600">
              <p className="mb-4 leading-relaxed">
                We are a <strong>Data + AI B2B Studio</strong> dedicated to bridging the gap between small businesses and enterprise-grade intelligence.
              </p>
              <p className="mb-4 leading-relaxed">
                Too many businesses are drowning in messy data or getting left behind by the AI revolution. We exist to change that. We don't just deliver models; we deliver <strong>clarity, leverage, and decision-making power</strong>.
              </p>
              <p className="leading-relaxed">
                Whether you are a retailer, a clinic, or a logistics firm, our goal is simple: start small, prove the value, and scale smart.
              </p>
            </div>
          </div>

          {/* COLUMN 2: Core Values List (Width: 3/12) */}
          <div className="lg:col-span-3 space-y-6 pt-2">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
              Our Philosophy
            </h4>
            
            <div className="flex items-start gap-3 group cursor-default">
              <div className="mt-1 w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-600 shadow-sm group-hover:border-blue-300 transition-colors">
                <Target size={16} />
              </div>
              <div>
                <h5 className="font-bold text-slate-900 text-sm">Outcomes Over Models</h5>
                <p className="text-xs text-slate-500 mt-1">We focus on revenue & costs, not complex code.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 group cursor-default">
              <div className="mt-1 w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-indigo-600 shadow-sm group-hover:border-indigo-300 transition-colors">
                <Lightbulb size={16} />
              </div>
              <div>
                <h5 className="font-bold text-slate-900 text-sm">Clarity First</h5>
                <p className="text-xs text-slate-500 mt-1">Clean data is the foundation of every decision.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 group cursor-default">
              <div className="mt-1 w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-emerald-600 shadow-sm group-hover:border-emerald-300 transition-colors">
                <TrendingUp size={16} />
              </div>
              <div>
                <h5 className="font-bold text-slate-900 text-sm">Scale Smart</h5>
                <p className="text-xs text-slate-500 mt-1">Start with manual wins, then automate.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 group cursor-default">
              <div className="mt-1 w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-amber-600 shadow-sm group-hover:border-amber-300 transition-colors">
                <Users size={16} />
              </div>
              <div>
                <h5 className="font-bold text-slate-900 text-sm">True Partnership</h5>
                <p className="text-xs text-slate-500 mt-1">We act as your internal data team.</p>
              </div>
            </div>
          </div>

          {/* COLUMN 3: Leadership Card (Width: 4/12) */}
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 relative overflow-hidden group hover:border-blue-100 transition-all">
              
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>

              {/* Profile Image */}
              <div className="relative mb-6 flex justify-center">
                <div className="w-24 h-24 rounded-full p-1 border-2 border-green-500 shadow-lg">
                  <div className="w-full h-full rounded-full bg-slate-200 overflow-hidden">
                     {/* Placeholder for Joseph Kami */}
                     <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Joseph" alt="Joseph Kami" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              {/* Quote Icon */}
              <div className="text-center mb-4">
                <span className="text-4xl text-green-500 font-serif leading-none opacity-50">“</span>
              </div>

              {/* Quote Text */}
              <p className="text-center text-slate-600 italic text-sm mb-6 relative z-10">
                "Small businesses don't care about models—they care about outcomes. Fate Dynamics is built to turn your data into a competitive advantage."
              </p>

              {/* Name & Title */}
              <div className="text-center border-t border-slate-100 pt-6">
                <h4 className="text-slate-900 font-bold text-lg">Joseph Kami</h4>
                <span className="text-blue-600 text-xs font-bold uppercase tracking-wider">
                  CEO & Founder
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;