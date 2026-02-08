import React from 'react';
import { ShoppingBag, Truck, Stethoscope, Sprout, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';

const IndustryGrid = () => {
  const industries = [
    {
      id: "R",
      name: "Retail & Chains",
      icon: <ShoppingBag className="w-6 h-6" />,
      desc: "Stop guessing what to stock. We help you predict demand per location.",
      useCases: ["Inventory Forecasting", "Customer Churn Analysis", "Basket Analysis"]
    },
    {
      id: "L",
      name: "Logistics",
      icon: <Truck className="w-6 h-6" />,
      desc: "Fuel and time are your biggest costs. We optimize both with data.",
      useCases: ["Route Optimization", "Fleet Maintenance Alerts", "Fuel Cost Analytics"]
    },
    {
      id: "H",
      name: "Healthcare",
      icon: <Stethoscope className="w-6 h-6" />,
      desc: "Reduce administrative burden so you can focus on patient care.",
      useCases: ["Appointment Reminders (Auto)", "Patient Flow Analysis", "Resource Allocation"]
    },
    {
      id: "A",
      name: "Agriculture",
      icon: <Sprout className="w-6 h-6" />,
      desc: "Smart farming starts with smart data. Monitor yields and inputs.",
      useCases: ["Yield Prediction", "Input Cost Tracking", "Weather Impact Analysis"]
    },
    {
      id: "P",
      name: "Professional Services",
      icon: <Briefcase className="w-6 h-6" />,
      desc: "Automate your reporting and give clients real-time visibility.",
      useCases: ["Automated Client Reports", "Project Profitability", "Time Tracking Analytics"]
    },
    {
      id: "E",
      name: "Education",
      icon: <GraduationCap className="w-6 h-6" />,
      desc: "Track student performance and streamline enrollment processes.",
      useCases: ["Enrollment Forecasting", "Student Performance Dashboards", "Automated Grading Ops"]
    }
  ];

  return (
    <div className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((item, index) => (
            <div 
              key={index} 
              className="group relative bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300"
            >
              {/* Header with Letter Icon */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  {item.id}
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {item.name}
                </h3>
              </div>

              {/* Description */}
              <p className="text-slate-600 mb-6 h-12">
                {item.desc}
              </p>

              {/* Use Cases List */}
              <div className="space-y-3 pt-6 border-t border-slate-200">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Key Solutions
                </span>
                <ul className="space-y-2">
                  {item.useCases.map((useCase, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                      {useCase}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hover CTA */}
              <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                <span className="inline-flex items-center text-blue-600 font-bold text-sm">
                  View Case Study <ArrowRight size={16} className="ml-2" />
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default IndustryGrid;