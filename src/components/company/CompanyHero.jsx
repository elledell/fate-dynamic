import React from 'react';

const CompanyHero = () => {
  return (
    <div className="relative isolate overflow-hidden bg-slate-900 py-24 sm:py-32">
      {/* Background Effects (Abstract Data map) */}
      <div className="absolute inset-0 -z-10">
         <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-slate-900 to-slate-950"></div>
         {/* Optional: Subtle background image of a team or abstract nodes */}
         <img 
           src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
           alt="Global Data Network" 
           className="h-full w-full object-cover opacity-10 animate-pulse"
           style={{ animationDuration: '10s' }}
         />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative z-10">
        <div className="mx-auto max-w-2xl">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold text-blue-400 ring-1 ring-inset ring-blue-400/30 mb-6 bg-blue-400/10">
            About Fate Dynamics
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
            Democratizing <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Data Intelligence
            </span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            We believe that powerful data tools shouldn't be reserved for the Fortune 500. 
            We exist to give small businesses the clarity, leverage, and automation they need to compete.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompanyHero;