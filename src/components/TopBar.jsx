import React from 'react';
import { MapPin, Mail, Phone, Facebook, Twitter, Instagram } from 'lucide-react';

const TopBar = () => {
  return (
    <>
      <style>
        {`
          @keyframes scroll-marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: flex;
            width: max-content;
            animation: scroll-marquee 15s linear infinite;
          }
        `}
      </style>

      <div className="bg-slate-900 text-slate-300 font-sans z-50 relative border-b border-slate-800">
        
        {/* ==============================
            DESKTOP VIEW
        ============================== */}
        <div className="hidden md:flex justify-center items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 text-xs font-medium">
          
          <div className="flex items-center gap-4 lg:gap-6">
            <span className="flex items-center gap-2 hover:text-blue-400 transition-colors cursor-default">
              <MapPin size={14} className="text-green-500" /> Location : Nairobi, Kenya
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-2 hover:text-blue-400 transition-colors cursor-default">
              <Mail size={14} className="text-green-500" /> Email : fatedynamics@gmail.com
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-2 hover:text-blue-400 transition-colors cursor-default">
              <Phone size={14} className="text-green-500" /> Phone : +254114965447
            </span>
            <span className="text-slate-600">•</span>
            
            <div className="flex items-center gap-3">
              <span className="font-semibold text-green-500">Follow:</span>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                <Facebook size={14} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                <Twitter size={14} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                <Instagram size={14} />
              </a>
            </div>
          </div>

        </div>

        {/* ==============================
            MOBILE VIEW
        ============================== */}
        <div className="md:hidden py-2 text-[11px] font-medium overflow-hidden flex items-center bg-slate-900">
          <div className="animate-marquee">
            <div className="flex gap-6 px-3">
              <span className="flex items-center gap-1"><MapPin size={12} className="text-green-500" /> Location : Nairobi, Kenya</span>
              <span className="flex items-center gap-1"><Mail size={12} className="text-green-500" /> Email : fatedynamics@gmail.com</span>
              <span className="flex items-center gap-1"><Phone size={12} className="text-green-500" /> Phone : +254114965447</span>
              <span className="flex items-center gap-2 text-green-500 font-semibold">
                Follow: 
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><Facebook size={12} className="text-slate-300 hover:text-blue-400" /></a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><Twitter size={12} className="text-slate-300 hover:text-blue-400" /></a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><Instagram size={12} className="text-slate-300 hover:text-blue-400" /></a>
              </span>
            </div>
            {/* Duplicate for smooth scroll loop */}
            <div className="flex gap-6 px-3">
              <span className="flex items-center gap-1"><MapPin size={12} className="text-green-500" /> Location : Nairobi, Kenya</span>
              <span className="flex items-center gap-1"><Mail size={12} className="text-green-500" /> Email : fatedynamics@gmail.com</span>
              <span className="flex items-center gap-1"><Phone size={12} className="text-green-500" /> Phone : +254114965447</span>
              <span className="flex items-center gap-2 text-green-500 font-semibold">
                Follow: 
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><Facebook size={12} className="text-slate-300 hover:text-blue-400" /></a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><Twitter size={12} className="text-slate-300 hover:text-blue-400" /></a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><Instagram size={12} className="text-slate-300 hover:text-blue-400" /></a>
              </span>
            </div>
          </div>
        </div>

      </div>
    </>
  );
};

export default TopBar;