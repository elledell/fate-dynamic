import React from 'react';
import { Briefcase, ArrowRight } from 'lucide-react';

const Careers = () => {
  return (
    <div className="bg-slate-900 py-24" id="careers">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Introduction */}
          <div className="flex flex-col justify-center">
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-blue-400 bg-blue-400/10 mb-6 w-max">
              Careers at Fate Dynamics
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl mb-6">
              Join the Mission
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              We are building a different kind of data company. One that values 
              <strong className="text-white"> outcomes over complexity</strong>.
            </p>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              If you love solving real-world problems for businesses and want to 
              work with a modern tech stack, we'd love to connect—even if we aren't actively hiring right now.
            </p>
            
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h4 className="text-white font-bold mb-2">Want to drop your resume?</h4>
              <p className="text-slate-400 text-sm mb-4">
                We are always looking for talent. Send your portfolio and tell us how you can help. We'll keep it on file for future openings.
              </p>
              <a href="mailto:careers@fatedynamics.com" className="text-blue-400 font-semibold text-sm hover:text-blue-300 flex items-center gap-2 w-max">
                Email us directly <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Right: Empty State (No Vacancies) */}
          <div className="bg-white/5 rounded-2xl border border-white/10 p-10 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
            <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mb-6">
              <Briefcase className="text-blue-400" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              No Current Vacancies
            </h3>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Our team is currently full, but we're growing fast! Check back later or drop us an email so we can reach out when a position opens up.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Careers;