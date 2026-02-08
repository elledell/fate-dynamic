import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      quote: "We were running a 3-location retail chain on messy spreadsheets. Fate Dynamics centralized everything. Now I check inventory and revenue in real-time on my phone.",
      author: "Sarah Jenkins",
      role: "Owner, Urban Retail Group",
      niche: "Retail",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop"
    },
    {
      quote: "The route optimization dashboard they built saved us 15% on fuel in the first month. The ROI was immediate. They didn't just give us data; they gave us a plan.",
      author: "David Okello",
      role: "Ops Manager, Swift Logistics",
      niche: "Logistics",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop"
    },
    {
      quote: "Automation changed our clinic. We used to spend hours manually chasing invoices. Now, the bots handle it. My staff can finally focus on patient care.",
      author: "Dr. Elena Rodriguez",
      role: "Founder, City Health Clinic",
      niche: "Healthcare",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <div className="bg-white py-24 border-t border-slate-100" id="testimonials">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">
            Client Stories
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Outcomes, Not Just Promises.
          </h3>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div 
              key={index} 
              className="bg-slate-50 rounded-2xl p-8 relative hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 border border-slate-100 group"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-8 text-blue-100 group-hover:text-blue-200 transition-colors">
                <Quote size={48} className="fill-current" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-amber-400 fill-current" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-slate-600 mb-8 relative z-10 leading-relaxed text-sm font-medium">
                "{review.quote}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={review.image} 
                  alt={review.author} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    {review.author}
                  </h4>
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    {review.role}
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span className="text-blue-600 font-semibold">{review.niche}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Testimonials;