
import React, { useState } from 'react';
import { Building2, Home, Ruler, Lightbulb, Users, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export default function ArchitectureServices() {
  const [hoveredService, setHoveredService] = useState(null);

  const services = [
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Commercial Architecture",
      description: "Transform your business vision into striking commercial spaces that inspire productivity and leave lasting impressions.",
      features: ["Office Buildings", "Retail Spaces", "Mixed-Use Developments"],
      gradient: "from-blue-600 to-cyan-500"
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Residential Design",
      description: "Craft bespoke homes that perfectly balance aesthetics, functionality, and your unique lifestyle needs.",
      features: ["Custom Homes", "Renovations", "Interior Design"],
      gradient: "from-purple-600 to-pink-500"
    },
    {
      icon: <Ruler className="w-8 h-8" />,
      title: "Urban Planning",
      description: "Design sustainable communities and public spaces that enhance urban living and foster connection.",
      features: ["Master Planning", "Public Spaces", "Infrastructure"],
      gradient: "from-emerald-600 to-teal-500"
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Sustainable Design",
      description: "Integrate eco-friendly solutions and green technologies to create environmentally responsible structures.",
      features: ["LEED Certification", "Energy Efficiency", "Green Materials"],
      gradient: "from-amber-600 to-orange-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Consultation Services",
      description: "Expert guidance throughout your project journey, from initial concept to final construction oversight.",
      features: ["Design Review", "Project Management", "Code Compliance"],
      gradient: "from-rose-600 to-red-500"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "3D Visualization",
      description: "Bring your project to life with photorealistic renderings and immersive virtual reality experiences.",
      features: ["3D Rendering", "Virtual Tours", "Animation"],
      gradient: "from-indigo-600 to-violet-500"
    }
  ];

  const processSteps = [
    { number: "01", title: "Discovery", description: "Understanding your vision and requirements" },
    { number: "02", title: "Concept", description: "Initial designs and creative exploration" },
    { number: "03", title: "Development", description: "Detailed planning and documentation" },
    { number: "04", title: "Delivery", description: "Construction support and final realization" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-lg rounded-full border border-white/20">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium">Architectural Excellence</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">
              Our <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              We blend innovation with timeless design principles to create spaces that inspire, function beautifully, and stand the test of time.
            </p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredService(idx)}
              onMouseLeave={() => setHoveredService(null)}
              className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-lg rounded-2xl p-8 border border-slate-700/50 hover:border-slate-600 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              {/* Hover Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>
              
              <div className="relative space-y-6">
                <div className={`inline-flex p-3 bg-gradient-to-br ${service.gradient} rounded-xl shadow-lg transition-transform duration-500 group-hover:scale-110`}>
                  {service.icon}
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold">{service.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{service.description}</p>
                </div>

                <div className="space-y-2 pt-4 border-t border-slate-700/50">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* <button className="flex items-center gap-2 text-cyan-400 font-medium group-hover:gap-3 transition-all duration-300">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </button> */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">Our <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Process</span></h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">A structured approach ensuring excellence at every stage of your project</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {processSteps.map((step, idx) => (
            <div key={idx} className="relative">
              {idx < processSteps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-slate-600 to-transparent"></div>
              )}
              <div className="relative space-y-4">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center border border-slate-700 shadow-xl">
                  <span className="text-3xl font-bold bg-gradient-to-br from-cyan-400 to-blue-500 bg-clip-text text-transparent">{step.number}</span>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="text-slate-400 text-sm">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-12 lg:p-16 overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
          
          <div className="relative text-center space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold">Ready to Start Your Project?</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Let's collaborate to transform your vision into an architectural masterpiece
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-300 shadow-xl hover:scale-105">
                Schedule Consultation
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-lg border border-white/20 font-semibold rounded-xl hover:bg-white/20 transition-all duration-300">
                View Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
