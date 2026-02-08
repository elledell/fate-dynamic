import React from 'react';
import { Briefcase, MapPin, Clock, ArrowRight } from 'lucide-react';

const Careers = () => {
  const jobs = [
    {
      title: "Data Analyst Intern",
      type: "Internship",
      location: "Remote / Hybrid (Nairobi)",
      desc: "Assist in cleaning datasets (Excel/SQL) and building simple dashboards. Perfect for students learning Python and Pandas.",
      tags: ["Python", "SQL", "Excel"]
    },
    {
      title: "Junior Automation Engineer",
      type: "Full-Time",
      location: "Nairobi, Kenya",
      desc: "Build n8n workflows and Python scripts to automate client operations. You love solving puzzles and saving people time.",
      tags: ["n8n", "API Integrations", "Python"]
    },
    {
      title: "Frontend Developer (React)",
      type: "Contract",
      location: "Remote",
      desc: "Help us build internal tools and client portals using React and Tailwind CSS. Eye for design (UI/UX) is a plus.",
      tags: ["React", "Tailwind", "Vite"]
    }
  ];

  return (
    <div className="bg-slate-900 py-24" id="careers">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Introduction */}
          <div>
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-blue-400 bg-blue-400/10 mb-6">
              We are hiring
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl mb-6">
              Join the Mission
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              We are building a different kind of data company. One that values 
              <strong> outcomes over complexity</strong>.
            </p>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              If you love solving real-world problems for small businesses and want to 
              work with a modern stack (Python, React, AI), we want to hear from you.
            </p>
            
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h4 className="text-white font-bold mb-2">Don't see a fit?</h4>
              <p className="text-slate-400 text-sm mb-4">
                We are always looking for talent. Send your portfolio and tell us how you can help.
              </p>
              <a href="mailto:careers@fatedynamics.com" className="text-blue-400 font-semibold text-sm hover:text-blue-300 flex items-center gap-2">
                Email us directly <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Right: Job List */}
          <div className="space-y-6">
            {jobs.map((job, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-6 border border-white/10 hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 group cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                      <span className="flex items-center gap-1"><Briefcase size={14} /> {job.type}</span>
                      <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                    </div>
                  </div>
                  <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Apply
                  </span>
                </div>
                
                <p className="text-slate-300 text-sm mb-4">
                  {job.desc}
                </p>

                <div className="flex gap-2">
                  {job.tags.map((tag, idx) => (
                    <span key={idx} className="text-xs font-mono text-blue-300 bg-blue-500/10 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};

export default Careers;