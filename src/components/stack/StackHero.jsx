import React from 'react';
import { Layers } from 'lucide-react';

const StackHero = () => {
  return (
    <div className="relative isolate overflow-hidden bg-slate-900 py-24 sm:py-32">
      {/* Background Tech Pattern */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold text-blue-400 ring-1 ring-inset ring-blue-400/30 mb-6 bg-blue-400/10">
          <Layers size={14} /> Technology Profile
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
          Built on a Modern, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
            Scalable Foundation
          </span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-300 max-w-2xl mx-auto">
          We don't chase trends. We choose battle-tested, enterprise-grade tools that prioritize 
          security, speed, and long-term maintainability.
        </p>
      </div>
    </div>
  );
};

export default StackHero;