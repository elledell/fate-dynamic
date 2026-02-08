import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Zap, Linkedin, Twitter, Facebook, Instagram, 
  Mail, Phone, MapPin, ArrowRight 
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900 font-sans">
      
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: Brand & Mission */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center transform -rotate-3">
                 <Zap className="text-white w-5 h-5 fill-current" />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                Fate <span className="text-blue-500">Dynamics</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              We bridge the gap between messy spreadsheets and enterprise-grade AI. 
              Start small, scale smart, and own your data.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link to="/company" className="text-slate-400 hover:text-blue-500 transition-colors text-sm">Who We Are</Link></li>
              <li><Link to="/company" className="text-slate-400 hover:text-blue-500 transition-colors text-sm">Our Philosophy</Link></li>
              <li><Link to="/company" className="text-slate-400 hover:text-blue-500 transition-colors text-sm">Careers</Link></li>
              <li><Link to="/company" className="text-slate-400 hover:text-blue-500 transition-colors text-sm">Blog & Insights</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link to="/industries" className="text-slate-400 hover:text-blue-500 transition-colors text-sm">Industries We Serve</Link></li>
              <li><a href="/#services" className="text-slate-400 hover:text-blue-500 transition-colors text-sm">Data Foundation</a></li>
              <li><a href="/#services" className="text-slate-400 hover:text-blue-500 transition-colors text-sm">Decision Intelligence</a></li>
              <li><a href="/#services" className="text-slate-400 hover:text-blue-500 transition-colors text-sm">Process Automation</a></li>
              <li><Link to="/stack" className="text-slate-400 hover:text-blue-500 transition-colors text-sm">Our Tech Stack</Link></li>
            </ul>
          </div>

          {/* Column 4: Newsletter / Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Stay Updated</h3>
            <p className="text-slate-400 text-sm mb-4">
              Get practical data tips for your business. No spam.
            </p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all text-sm"
              />
              <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm">
                Subscribe <ArrowRight size={16} />
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Bottom Bar: Legal & Contact Info */}
      <div className="border-t border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex flex-wrap gap-6 text-sm text-slate-500">
             <span className="flex items-center gap-2"><MapPin size={14} /> Nairobi, Kenya</span>
             <span className="flex items-center gap-2"><Mail size={14} /> hello@fatedynamics.com</span>
             <span className="flex items-center gap-2"><Phone size={14} /> +254 700 000 000</span>
          </div>

          <div className="flex gap-6 text-sm text-slate-500">
            <span>&copy; {currentYear} Fate Dynamics.</span>
            <a href="#" className="hover:text-blue-500">Privacy</a>
            <a href="#" className="hover:text-blue-500">Terms</a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;