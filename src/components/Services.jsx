import React from 'react';
import { 
  Database, LineChart, Cpu, Check, ArrowRight 
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      tier: "Tier 1",
      title: "Data Foundation",
      price: "From $300",
      desc: "For businesses drowning in spreadsheets. We clean your data and build a single source of truth.",
      icon: <Database className="w-10 h-10 text-blue-600" />,
      features: [
        "Data Audit & Cleanup",
        "Business Dashboards",
        "Data Warehousing",
        "Excel to SQL Migration"
      ],
      link: "#foundation"
    },
    {
      tier: "Tier 2",
      title: "Decision Intelligence",
      price: "From $500",
      desc: "Move from guesswork to strategy. Forecast sales, spot churn, and optimize pricing.",
      icon: <LineChart className="w-10 h-10 text-indigo-600" />,
      features: [
        "Sales Forecasting",
        "Inventory Demand Planning",
        "Customer Segmentation",
        "Marketing ROI Analysis"
      ],
      link: "#intelligence"
    },
    {
      tier: "Tier 3",
      title: "Automation & AI",
      price: "Retainers from $100/mo",
      desc: "Stop manual busywork. We build custom bots to handle invoices, alerts, and reporting.",
      icon: <Cpu className="w-10 h-10 text-emerald-600" />,
      features: [
        "Workflow Automation (n8n)",
        "AI Chatbots for Data",
        "Document Parsing (Invoices)",
        "Automated Reporting"
      ],
      link: "#automation"
    }
  ];

  return (
    <div className="bg-slate-50 py-24" id="services">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-bold text-blue-600 tracking-wide uppercase">
            Our Services
          </h2>
          <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Start Small. Scale Smart.
          </h3>
          <p className="mt-4 text-lg text-slate-600">
            We don't sell complex models you don't need. We sell outcomes: 
            clarity, leverage, and time back.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200 p-8 hover:shadow-xl hover:border-blue-200 transition-all duration-300 group"
            >
              {/* Icon & Tier Label */}
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-blue-50 transition-colors">
                  {service.icon}
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                  {service.tier}
                </span>
              </div>

              {/* Title & Price */}
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {service.title}
              </h3>
              <div className="text-sm font-semibold text-blue-600 mb-4">
                {service.price}
              </div>
              <p className="text-slate-600 mb-8 flex-grow">
                {service.desc}
              </p>

              {/* Feature List */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Action Button */}
              <a 
                href={service.link}
                className="mt-auto w-full inline-flex justify-center items-center px-4 py-3 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300"
              >
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Services;