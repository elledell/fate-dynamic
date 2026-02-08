import React from 'react';
import { ArrowRight, Calendar, User } from 'lucide-react';

const BlogPreview = () => {
  const posts = [
    {
      category: "Strategy",
      date: "Feb 8, 2026",
      author: "Joseph Kami",
      title: "Why 'Big Data' is a Trap for Small Business",
      excerpt: "Stop trying to build a data lake. Start by cleaning your spreadsheets. Here is why starting small yields faster ROI.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
      link: "#"
    },
    {
      category: "Tech Guide",
      date: "Jan 24, 2026",
      author: "Tech Team",
      title: "Automating Invoices with Python & n8n",
      excerpt: "A step-by-step guide on how we saved a logistics client 10 hours a week by automating their billing process.",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop",
      link: "#"
    },
    {
      category: "Case Study",
      date: "Jan 10, 2026",
      author: "Sarah J.",
      title: "From Excel Hell to SQL Heaven",
      excerpt: "How a retail chain migrated their inventory system to a centralized database without disrupting daily operations.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
      link: "#"
    }
  ];

  return (
    <div className="bg-slate-50 py-24 border-t border-slate-100" id="blog">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">
              From the Blog
            </h2>
            <h3 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Latest Insights & News
            </h3>
            <p className="mt-4 text-slate-600">
              Practical advice on data strategy, automation tutorials, and industry trends.
            </p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors">
            View all articles <ArrowRight size={18} />
          </a>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 group cursor-pointer flex flex-col">
              
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-800 shadow-sm">
                  {post.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                
                {/* Meta Data */}
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                  <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                </div>

                <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                  {post.title}
                </h4>
                
                <p className="text-slate-600 text-sm mb-6 flex-grow leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-100">
                  <span className="text-blue-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                    Read Article <ArrowRight size={16} />
                  </span>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 text-center md:hidden">
          <a href="#" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors">
            View all articles <ArrowRight size={18} />
          </a>
        </div>

      </div>
    </div>
  );
};

export default BlogPreview;