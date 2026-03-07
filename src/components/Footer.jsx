import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Zap, Linkedin, Twitter, Instagram, Mail, Phone, MapPin, ArrowRight, ChevronUp
} from 'lucide-react';
// Make sure the path to your image is correct
import footerBg from '../assets/footer.jfif';

const Footer = () => {
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Show button when page is scrolled down
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollButton(true);
      } else {
        setShowScrollButton(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll back to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer 
      className="relative text-slate-300 font-sans bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 bg-slate-950/90 z-0"></div>

      {/* Main Content - z-10 puts it above the overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-12 pt-16 lg:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* 1. Brand & Mission (Span 4 cols) */}
          <div className="lg:col-span-4 space-y-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center transform -rotate-3 shadow-lg shadow-blue-900/20">
                <Zap className="text-white w-6 h-6 fill-current" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                Fate <span className="text-blue-500">Dynamics</span>
              </span>
            </Link>
            <p className="text-slate-400 text-base leading-relaxed pr-6">
              We bridge the gap between messy spreadsheets and enterprise-grade AI. Start small, scale smart, and own your data.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a href="https://ke.linkedin.com/" className="w-10 h-10 bg-slate-800/50 flex items-center justify-center rounded-lg text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300 group">
                <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://x.com/" className="w-10 h-10 bg-slate-800/50 flex items-center justify-center rounded-lg text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300 group">
                <Twitter size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://www.instagram.com/" className="w-10 h-10 bg-slate-800/50 flex items-center justify-center rounded-lg text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300 group">
                <Instagram size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* 2. Links & Newsletter (Span 8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-12 lg:gap-8">
            
            {/* Company Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Company</h4>
              <ul className="space-y-4">
                <li><Link to="/company" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>Who We Are</Link></li>
                <li><Link to="/company" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>Our Philosophy</Link></li>
                <li><Link to="/company" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>Careers</Link></li>
                <li><Link to="/company" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>Blog & Insights</Link></li>
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6">Services</h4>
              <ul className="space-y-4">
                <li><Link to="/industries" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>Industries We Serve</Link></li>
                <li><Link to="/#services" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>Data Foundation</Link></li>
                <li><Link to="/#services" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>Decision Intelligence</Link></li>
                <li><Link to="/#services" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>Process Automation</Link></li>
                <li><Link to="/stack" className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></span>Our Tech Stack</Link></li>
              </ul>
            </div>

            {/* Newsletter - Spans 2 cols on medium screens */}
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-white font-bold text-lg mb-6">Stay Updated</h4>
              <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                Get practical data tips for your business. No spam.
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full w-full bg-slate-900/50 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-slate-300 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all group">
                  Subscribe <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-slate-800/50 py-8 bg-slate-950/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Contact Info */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-blue-500" />
              <span>Nairobi, Kenya</span>
            </div>
            <a href="mailto:hello@fatedynamics.com" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
              <Mail size={16} className="text-blue-500" />
              <span>hello@fatedynamics.com</span>
            </a>
            <a href="tel:+254114965447" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
              <Phone size={16} className="text-blue-500" />
              <span>+254114965447</span>
            </a>
          </div>

          {/* Copyright & Legal */}
          <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm text-slate-500">
            <p>© 2026 Fate Dynamics.</p>
            <Link to="/privacy" className="hover:text-slate-300 transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">Terms</Link>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900"
          aria-label="Scroll to top"
        >
          <ChevronUp size={24} />
        </button>
      )}
    </footer>
  );
};

export default Footer;