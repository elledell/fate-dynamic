import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; 
import { 
  ChevronDown, Menu, X, Plus, Minus,
  Zap, Database, Cpu, AlertTriangle, 
  CheckCircle2, PlayCircle, BarChart3, Award
} from 'lucide-react';

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const [scrolled, setScrolled] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();

  const handleMouseEnter = (menu) => setActiveMenu(menu);
  const handleMouseLeave = () => setActiveMenu(null);

  const toggleMobileSection = (section) => {
    setMobileExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll(); // check on mount
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- THE MASTER NAVIGATION HANDLER ---
  const handleNavigation = (e, path) => {
    e.preventDefault();
    setIsMobileOpen(false); // Close mobile drawer
    setActiveMenu(null);    // Close desktop dropdowns

    if (path.startsWith('/#')) {
      // It's a smooth-scroll section link (e.g., /#problem)
      const targetId = path.replace('/#', '');
      
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(targetId);
          if (element) {
            window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.getElementById(targetId);
        if (element) {
          window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
        }
        window.history.pushState(null, '', path);
      }
    } else {
      // It's a standard page link (e.g., /company, /industries)
      navigate(path);
      window.scrollTo(0, 0); // Always scroll to top of new page
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 font-sans transition-all duration-300 ease-in-out ${
        scrolled
          ? 'bg-white border-b border-slate-200 shadow-md'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* LOGO */}
          <a href="/" onClick={(e) => handleNavigation(e, '/')} className="flex-shrink-0 flex items-center gap-2 cursor-pointer z-50 relative">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center transform -rotate-3">
              <Zap className="text-white w-6 h-6 fill-current" />
            </div>
            <span className={`font-bold text-xl tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-slate-900' : 'text-white'
            }`}>
              Fate <span className="text-blue-400">Dynamics</span>
            </span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex space-x-8 h-full items-center">

            {/* Platform Dropdown */}
<div className="relative h-full flex items-center" onMouseEnter={() => handleMouseEnter('platform')} onMouseLeave={handleMouseLeave}>
  <a 
    href="/#home" 
    onClick={(e) => handleNavigation(e, '/#home')}
    className={`flex items-center gap-1 text-sm font-semibold transition-colors duration-300 ${scrolled ? 'text-slate-600 hover:text-blue-600' : 'text-white/90 hover:text-white'}`}
  >
    Platform <ChevronDown size={14} />
  </a>
              {activeMenu === 'platform' && (
                <div className="absolute top-full -left-10 w-[600px] bg-white shadow-2xl rounded-b-xl border-t-2 border-blue-600 grid grid-cols-2 p-6 gap-6 animate-in fade-in slide-in-from-top-2 duration-200">
                  <a href="/#problem" onClick={(e) => handleNavigation(e, '/#problem')} className="group/item flex gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="mt-1"><div className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center"><AlertTriangle size={16} /></div></div>
                    <div><h4 className="font-bold text-slate-900 text-sm group-hover/item:text-blue-600">The Problem</h4><p className="text-xs text-slate-500 mt-1">Why spreadsheets break.</p></div>
                  </a>
                  <a href="/#solutions" onClick={(e) => handleNavigation(e, '/#solutions')} className="group/item flex gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="mt-1"><div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center"><CheckCircle2 size={16} /></div></div>
                    <div><h4 className="font-bold text-slate-900 text-sm group-hover/item:text-blue-600">The Solution</h4><p className="text-xs text-slate-500 mt-1">Our 3-step methodology.</p></div>
                  </a>
                  <a href="/#process" onClick={(e) => handleNavigation(e, '/#process')} className="group/item flex gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="mt-1"><div className="w-8 h-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center"><PlayCircle size={16} /></div></div>
                    <div><h4 className="font-bold text-slate-900 text-sm group-hover/item:text-blue-600">How It Works</h4><p className="text-xs text-slate-500 mt-1">Discovery to Delivery.</p></div>
                  </a>
                  <a href="/#testimonials" onClick={(e) => handleNavigation(e, '/#testimonials')} className="group/item flex gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="mt-1"><div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center"><Award size={16} /></div></div>
                    <div><h4 className="font-bold text-slate-900 text-sm group-hover/item:text-blue-600">Success Stories</h4><p className="text-xs text-slate-500 mt-1">See our client results.</p></div>
                  </a>
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div className="relative h-full flex items-center" onMouseEnter={() => handleMouseEnter('services')} onMouseLeave={handleMouseLeave}>
              <button className={`flex items-center gap-1 text-sm font-semibold transition-colors duration-300 ${scrolled ? 'text-slate-600 hover:text-blue-600' : 'text-white/90 hover:text-white'}`}>
                Services <ChevronDown size={14} />
              </button>

              {activeMenu === 'services' && (
                <div className="absolute top-full -left-20 w-[800px] bg-white shadow-2xl rounded-b-xl border-t-2 border-blue-600 grid grid-cols-3 p-8 gap-8 animate-in fade-in slide-in-from-top-2 duration-200">
                  <a href="/#services" onClick={(e) => handleNavigation(e, '/#services')} className="group/item">
                    <div className="flex items-center gap-2 mb-2 text-blue-600 font-bold group-hover/item:translate-x-1 transition-transform"><Database size={18} /> <span>Data Foundation</span></div>
                    <p className="text-xs text-slate-500">Audit, cleaning, and warehousing.</p>
                  </a>
                  <a href="/#services" onClick={(e) => handleNavigation(e, '/#services')} className="group/item">
                    <div className="flex items-center gap-2 mb-2 text-indigo-600 font-bold group-hover/item:translate-x-1 transition-transform"><BarChart3 size={18} /> <span>Decision Intel</span></div>
                    <p className="text-xs text-slate-500">Forecasting and dashboards.</p>
                  </a>
                  <a href="/#services" onClick={(e) => handleNavigation(e, '/#services')} className="group/item">
                    <div className="flex items-center gap-2 mb-2 text-emerald-600 font-bold group-hover/item:translate-x-1 transition-transform"><Cpu size={18} /> <span>Automation</span></div>
                    <p className="text-xs text-slate-500">AI workflows and bots.</p>
                  </a>
                </div>
              )}
            </div>

            {/* Company Dropdown */}
            <div className="relative h-full flex items-center" onMouseEnter={() => handleMouseEnter('company')} onMouseLeave={handleMouseLeave}>
              <a href="/company" onClick={(e) => handleNavigation(e, '/company')} className={`flex items-center gap-1 text-sm font-semibold transition-colors duration-300 ${scrolled ? 'text-slate-600 hover:text-blue-600' : 'text-white/90 hover:text-white'}`}>
                Company <ChevronDown size={14} />
              </a>

              {activeMenu === 'company' && (
                <div className="absolute top-full -left-10 w-[200px] bg-white shadow-xl rounded-b-xl border-t-2 border-blue-600 py-4 animate-in fade-in slide-in-from-top-2 duration-200 flex flex-col">
                  <a href="/company" onClick={(e) => handleNavigation(e, '/company')} className="px-6 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-slate-50">Who We Are</a>
                  <a href="/company" onClick={(e) => handleNavigation(e, '/company')} className="px-6 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-slate-50">Careers</a>
                  <a href="/company" onClick={(e) => handleNavigation(e, '/company')} className="px-6 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-slate-50">Blog</a>
                </div>
              )}
            </div>

            {/* Standalone Desktop Links */}
            <a href="/industries" onClick={(e) => handleNavigation(e, '/industries')} className={`text-sm font-semibold transition-colors duration-300 ${scrolled ? 'text-slate-600 hover:text-blue-600' : 'text-white/90 hover:text-white'}`}>
              Industries
            </a>
            <a href="/stack" onClick={(e) => handleNavigation(e, '/stack')} className={`text-sm font-semibold transition-colors duration-300 ${scrolled ? 'text-slate-600 hover:text-blue-600' : 'text-white/90 hover:text-white'}`}>
              Our Stack
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="/contact"
              onClick={(e) => handleNavigation(e, '/contact')}
              className={`px-5 py-2.5 text-sm font-bold rounded transition-all duration-300 ${
                scrolled
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20'
                  : 'bg-white/15 hover:bg-white/25 text-white border border-white/40 backdrop-blur-sm'
              }`}
            >
              Book Discovery
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileOpen(true)} className={`p-2 transition-colors ${scrolled ? 'text-slate-600' : 'text-white'}`}>
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Overlay & Drawer */}
      {isMobileOpen && <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[60]" onClick={() => setIsMobileOpen(false)} />}

      <div className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl z-[70] transform transition-transform duration-300 ease-out ${isMobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <span className="text-slate-900 font-bold text-xl">Menu</span>
            <button onClick={() => setIsMobileOpen(false)} className="text-slate-400 hover:text-red-500"><X size={24} /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-2">
            {/* Platform Accordion */}
            <div className="border-b border-slate-50 pb-2">
              <button onClick={() => toggleMobileSection('platform')} className="flex items-center justify-between w-full py-3 text-left">
                <span className="font-bold text-slate-800 text-lg">Platform</span>
                {mobileExpanded['platform'] ? <Minus size={20} className="text-blue-600" /> : <Plus size={20} className="text-slate-400" />}
              </button>
              <div className={`space-y-2 pl-4 overflow-hidden transition-all duration-300 ${mobileExpanded['platform'] ? 'max-h-60 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                <a href="/#problem" className="block text-slate-600 py-1" onClick={(e) => handleNavigation(e, '/#problem')}>The Problem</a>
                <a href="/#solutions" className="block text-slate-600 py-1" onClick={(e) => handleNavigation(e, '/#solutions')}>The Solution</a>
                <a href="/#process" className="block text-slate-600 py-1" onClick={(e) => handleNavigation(e, '/#process')}>How It Works</a>
                <a href="/#testimonials" className="block text-slate-600 py-1" onClick={(e) => handleNavigation(e, '/#testimonials')}>Success Stories</a>
              </div>
            </div>

            {/* Services Accordion */}
            <div className="border-b border-slate-50 pb-2">
              <button onClick={() => toggleMobileSection('services')} className="flex items-center justify-between w-full py-3 text-left">
                <span className="font-bold text-slate-800 text-lg">Services</span>
                {mobileExpanded['services'] ? <Minus size={20} className="text-blue-600" /> : <Plus size={20} className="text-slate-400" />}
              </button>
              <div className={`space-y-2 pl-4 overflow-hidden transition-all duration-300 ${mobileExpanded['services'] ? 'max-h-48 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                <a href="/#services" className="block text-slate-600 py-1" onClick={(e) => handleNavigation(e, '/#services')}>Data Foundation</a>
                <a href="/#services" className="block text-slate-600 py-1" onClick={(e) => handleNavigation(e, '/#services')}>Decision Intel</a>
                <a href="/#services" className="block text-slate-600 py-1" onClick={(e) => handleNavigation(e, '/#services')}>Automation</a>
              </div>
            </div>

            {/* Mobile Standalone Links */}
            <a href="/company" onClick={(e) => handleNavigation(e, '/company')} className="block w-full py-3 text-left font-bold text-slate-800 text-lg border-b border-slate-50">Company</a>
            <a href="/industries" onClick={(e) => handleNavigation(e, '/industries')} className="block w-full py-3 text-left font-bold text-slate-800 text-lg border-b border-slate-50">Industries</a>
            <a href="/stack" onClick={(e) => handleNavigation(e, '/stack')} className="block w-full py-3 text-left font-bold text-slate-800 text-lg border-b border-slate-50">Our Stack</a>
          </div>

          <div className="p-6 border-t border-slate-100">
            <a href="/contact" onClick={(e) => handleNavigation(e, '/contact')} className="w-full flex items-center justify-center px-5 py-3 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded transition-colors shadow-md">
              Book Discovery
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;