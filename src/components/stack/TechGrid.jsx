import React from 'react';
import { Database, Layout, Cpu, Code2, Server, Lock } from 'lucide-react';

const TechGrid = () => {
  const categories = [
    {
      title: "Data & Backend",
      icon: <Database className="text-blue-500" />,
      desc: "The heavy lifting. We ingest, clean, and store your data here.",
      tools: [
        { name: "Python", tag: "Processing", desc: "Pandas & NumPy for complex data cleaning." },
        { name: "PostgreSQL", tag: "Database", desc: "Reliable, open-source SQL storage." },
        { name: "MySQL", tag: "Legacy", desc: "Integration with existing legacy systems." },
        { name: "Django/FastAPI", tag: "API", desc: "Secure backend logic and endpoints." }
      ]
    },
    {
      title: "Visualization & BI",
      icon: <Layout className="text-purple-500" />,
      desc: "Turning numbers into pictures you can actually understand.",
      tools: [
        { name: "Tableau", tag: "Enterprise", desc: "Complex, interactive visual analytics." },
        { name: "PowerBI", tag: "Microsoft", desc: "Seamless integration for Office 365 teams." },
        { name: "Metabase", tag: "Open Source", desc: "Simple, embeddable dashboards." },
        { name: "Excel", tag: "Universal", desc: "Advanced modeling and financial reporting." }
      ]
    },
    {
      title: "Web & Frontend",
      icon: <Code2 className="text-cyan-500" />,
      desc: "Beautiful, responsive interfaces for your team and customers.",
      tools: [
        { name: "React.js", tag: "UI Library", desc: "Dynamic, fast user interfaces." },
        { name: "Tailwind CSS", tag: "Styling", desc: "Modern, responsive design system." },
        { name: "Vite", tag: "Build Tool", desc: "Lightning-fast development environment." },
        { name: "TypeScript", tag: "Safety", desc: "Bug-resistant code architecture." }
      ]
    },
    {
      title: "Automation & Ops",
      icon: <Cpu className="text-green-500" />,
      desc: "The robots that do the boring work for you.",
      tools: [
        { name: "n8n", tag: "Workflow", desc: "Node-based workflow automation." },
        { name: "Docker", tag: "Container", desc: "Consistent deployment everywhere." },
        { name: "GitHub", tag: "Version Control", desc: "Code safety and collaboration." },
        { name: "Vercel/AWS", tag: "Hosting", desc: "Scalable cloud infrastructure." }
      ]
    }
  ];

  return (
    <div className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                <div className="p-3 bg-slate-50 rounded-xl">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{cat.title}</h3>
                  <p className="text-sm text-slate-500">{cat.desc}</p>
                </div>
              </div>

              {/* Tools List */}
              <div className="space-y-4">
                {cat.tools.map((tool, tIdx) => (
                  <div key={tIdx} className="flex items-start justify-between group">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm group-hover:text-blue-600 transition-colors">
                        {tool.name}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">{tool.desc}</p>
                    </div>
                    <span className="px-2 py-1 rounded bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wide">
                      {tool.tag}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default TechGrid;