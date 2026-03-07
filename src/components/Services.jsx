import React from 'react';
import { Link } from 'react-router-dom'; // 1. Import Link from React Router
import { Database, LineChart, Cpu, Check, ArrowRight } from 'lucide-react';

const Services = () => {
  const servicesData = [
    {
      tier: "TIER 1",
      title: "Data Foundation",
      icon: <Database size={28} className="text-blue-600" />,
      iconBg: "bg-blue-50",
      description: "For businesses drowning in spreadsheets. We clean your data and build a single source of truth.",
      features: [
        "Data Audit & Cleanup",
        "Business Dashboards",
        "Data Warehousing",
        "Excel to SQL Migration"
      ]
    },
    {
      tier: "TIER 2",
      title: "Decision Intelligence",
      icon: <LineChart size={28} className="text-indigo-600" />,
      iconBg: "bg-indigo-50",
      description: "Move from guesswork to strategy. Forecast sales, spot churn, and optimize pricing.",
      features: [
        "Sales Forecasting",
        "Inventory Demand Planning",
        "Customer Segmentation",
        "Marketing ROI Analysis"
      ]
    },
    {
      tier: "TIER 3",
      title: "Automation & AI",
      icon: <Cpu size={28} className="text-emerald-600" />,
      iconBg: "bg-emerald-50",
      description: "Stop manual busywork. We build custom bots to handle invoices, alerts, and reporting.",
      features: [
        "Workflow Automation (n8n)",
        "AI Chatbots for Data",
        "Document Parsing (Invoices)",
        "Automated Reporting"
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">How We Help You Grow</h2>
          <p className="mt-4 text-lg text-slate-600">
            Start with the foundation, or jump straight to advanced AI automation. We meet you where you are.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col h-full"
            >
              
              {/* Card Header (Icon & Tier Badge) */}
              <div className="flex justify-between items-start mb-6">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${service.iconBg}`}>
                  {service.icon}
                </div>
                <span className="px-3 py-1 bg-slate-100 text-slate-500 text-xs font-bold rounded-full tracking-wider">
                  {service.tier}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-8 min-h-[60px]">
                {service.description}
              </p>

              {/* Features List */}
              <ul className="space-y-4 mb-8 flex-grow">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* 2. Replaced the <a> tag with a <Link> navigating to /contact */}
              <Link 
                to="/contact" 
                className="mt-auto flex items-center justify-center gap-2 w-full py-3.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors group"
              >
                Learn more 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;