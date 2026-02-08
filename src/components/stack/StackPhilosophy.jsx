import React from 'react';
import { Lock, Server, Zap } from 'lucide-react';

const StackPhilosophy = () => {
  return (
    <div className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Why this stack?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4">
              <Lock size={20} />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Security First</h3>
            <p className="text-slate-600 text-sm">
              We rely on established frameworks like Django and React that have robust security communities.
            </p>
          </div>
          <div>
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
              <Server size={20} />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Data Ownership</h3>
            <p className="text-slate-600 text-sm">
              We prefer open-source databases (Postgres) so you own your data, not a proprietary vendor.
            </p>
          </div>
          <div>
            <div className="mx-auto w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-4">
              <Zap size={20} />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Performance</h3>
            <p className="text-slate-600 text-sm">
              Tailwind and Vite allow us to ship lightweight, lightning-fast web applications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StackPhilosophy;