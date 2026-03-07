import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, MessageSquare, MessageCircle } from 'lucide-react';

const Contact = () => {
  // Scroll to top when the page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Form State to capture user input
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: '',
    message: ''
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // WhatsApp click handler
  const handleWhatsApp = () => {
    // Check if they entered at least a name or message to avoid blank texts
    const text = `Hello Fate Dynamics! My name is ${formData.firstName} ${formData.lastName}. I'm interested in ${formData.service || 'your services'}. %0A%0AMessage: ${formData.message}`;
    const url = `https://wa.me/254114965447?text=${text}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      
      {/* --- PAGE HEADER --- */}
      <div className="bg-slate-900 py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Let's Talk <span className="text-blue-500">Data</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Ready to stop guessing and start growing? Reach out to discover how Fate Dynamics can transform your business operations.
          </p>
        </div>
      </div>

      {/* --- CONTACT SECTION --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* LEFT: Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Get in Touch</h2>
            <p className="text-slate-600 mb-12">
              Whether you need a complete data overhaul, automated workflows, or just have a few questions about our process, our team is here to help.
            </p>

            <div className="space-y-8">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Email Us</h4>
                  <p className="text-slate-600 mb-1">Our friendly team is here to help.</p>
                  <a href="mailto:fatedynamics@gmail.com" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                    fatedynamics@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Call Us</h4>
                  <p className="text-slate-600 mb-1">Mon-Fri from 8am to 5pm EAT.</p>
                  <a href="tel:+254114965447" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                    +254 114 965 447
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Office</h4>
                  <p className="text-slate-600 mb-1">Come say hello at our HQ.</p>
                  <span className="text-slate-900 font-medium">
                    Nairobi, Kenya
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-xl border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
              <MessageSquare className="text-blue-600" size={28} />
              <h3 className="text-2xl font-bold text-slate-900">Send a Message</h3>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-semibold text-slate-700 mb-2">First Name</label>
                  <input type="text" id="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none" placeholder="fate" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-semibold text-slate-700 mb-2">Last Name</label>
                  <input type="text" id="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none" placeholder="Dynamic" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                <input type="email" id="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none" placeholder="fate@company.com" />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-slate-700 mb-2">How can we help?</label>
                <select id="service" value={formData.service} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none text-slate-600">
                  <option value="">Select a service...</option>
                  <option value="Data Foundation & Cleanup">Data Foundation & Cleanup</option>
                  <option value="Decision Intelligence & Dashboards">Decision Intelligence & Dashboards</option>
                  <option value="Automation & AI">Automation & AI</option>
                  <option value="Other Inquiry">Other Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                <textarea id="message" value={formData.message} onChange={handleChange} rows="4" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none resize-none" placeholder="Tell us about your project or data challenges..."></textarea>
              </div>

              {/* ACTION BUTTON */}
              <div className="pt-2">
                <button 
                  type="button" 
                  onClick={handleWhatsApp}
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-lg shadow-lg shadow-green-500/20 transition-all flex items-center justify-center gap-2 group"
                >
                  <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
                  Send via WhatsApp
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;