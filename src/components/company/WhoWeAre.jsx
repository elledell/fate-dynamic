import React from 'react';

const WhoWeAre = () => {
  return (
    <div className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* COLUMN 1: IMAGE CARD */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
            {/* Background Image */}
            <img 
              src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2232&auto=format&fit=crop" 
              alt="Future Technology" 
              className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply"></div>
            
            {/* Text Overlay (Centered) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Circular glowing effect behind text */}
                <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>
                <h2 className="relative text-5xl font-bold text-white tracking-tight drop-shadow-lg text-center leading-tight">
                  Who we <br />
                  <span className="text-blue-400">are?</span>
                </h2>
              </div>
            </div>
          </div>

          {/* COLUMN 2: TEXT CONTENT */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-1 w-12 bg-blue-600 rounded-full"></div>
              <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">About Us</span>
            </div>
            
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Who We <span className="text-blue-600">Are</span>
            </h2>

            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                <strong>Fate Dynamics</strong> is a modern Data + AI B2B Studio dedicated to bridging the gap between small businesses and enterprise-grade intelligence.
              </p>
              <p>
                We specialize in turning messy data into actionable decisions. Whether it is a retail chain needing inventory forecasting or a clinic automating appointments, we deliver solutions that streamline operations and drive profit.
              </p>
              <p>
                Rooted in the philosophy of <em>"Outcomes over Models,"</em> we don't just deliver code—we act as your strategic partner to help you start small and scale smart.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-100">
              <p className="text-blue-600 font-bold text-lg">
                We believe that powerful data tools shouldn't be reserved for the Fortune 500. We are here to democratize intelligence.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default WhoWeAre;