import React from 'react';

const IndustriesHero = () => {
  return (
    <div className="relative isolate overflow-hidden bg-slate-900 py-24 sm:py-32">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 -z-10">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
          alt="City Skyscrapers" 
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-blue-900/40"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold text-blue-400 ring-1 ring-inset ring-blue-400/30 mb-6 bg-blue-400/10">
          Sectors We Serve
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
          Tailored Intelligence for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
            Every Industry
          </span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-300 max-w-2xl mx-auto">
          Data problems look different in every sector. Whether you are tracking shipping containers or patient records, we build custom solutions that fit your reality.
        </p>
      </div>
    </div>
  );
};

export default IndustriesHero;