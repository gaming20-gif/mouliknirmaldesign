
import {  Building2,  Briefcase, Phone, ArrowRight, Award, Star, Mail } from 'lucide-react';

export default function ArchitectureWebsite() {
 
  

  const projects = [
    { title: "Modern Villa", category: "Residential", image: "bg-gradient-to-br from-slate-400 to-slate-600" },
    { title: "Corporate Tower", category: "Commercial", image: "bg-gradient-to-br from-blue-400 to-blue-600" },
    { title: "Luxury Interior", category: "Interior", image: "bg-gradient-to-br from-amber-400 to-amber-600" },
    { title: "Urban Plaza", category: "Urban Planning", image: "bg-gradient-to-br from-green-400 to-green-600" }
  ];

  return (
    <div className="bg-gray-50">
      {/* Navbar */}
    
    

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-amber-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-400 text-sm font-medium">
                Award-Winning Design Studio
              </div>
              <h2 className="text-5xl md:text-6xl font-bold leading-tight">
                Building Dreams Into <span className="text-amber-500">Reality</span>
              </h2>
              <p className="text-xl text-gray-300">
                We transform spaces into architectural masterpieces that inspire and endure. Your vision, our expertise.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-8 py-4 bg-amber-500 hover:bg-amber-600 rounded-lg font-semibold flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-amber-500/50 transform hover:scale-105">
                  <span>View Our Project</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-slate-900 rounded-lg font-semibold transition-all duration-300">
                  Contact Us
                </button>
              </div>
            </div>
            <div className="relative h-96 md:h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-blue-500/20 rounded-2xl transform rotate-3"></div>
              <div className="absolute inset-4 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl flex items-center justify-center">
                <Building2 className="h-32 w-32 text-amber-500 opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "250+", label: "Projects Completed" },
              { number: "15+", label: "Years Experience" },
              { number: "50+", label: "Team Members" },
              { number: "98%", label: "Client Satisfaction" }
            ].map((stat, i) => (
              <div key={i} className="text-center group cursor-pointer">
                <div className="text-4xl md:text-5xl font-bold text-slate-900 group-hover:text-amber-500 transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-600 mt-2 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Our Services</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Building2, title: "Architectural Design", desc: "Innovative designs that blend functionality with aesthetic excellence" },
              { icon: Briefcase, title: "Project Management", desc: "End-to-end project coordination ensuring timely delivery" },
              { icon: Award, title: "Consultation", desc: "Expert guidance from concept to completion" }
            ].map((service, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
                <div className="w-16 h-16 bg-amber-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h4>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Featured Projects</h3>
            <p className="text-xl text-gray-600">Showcasing our finest work</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, i) => (
              <div key={i} className="group cursor-pointer">
                <div className={`h-64 ${project.image} rounded-2xl mb-4 transform group-hover:scale-105 transition-all duration-300 shadow-lg group-hover:shadow-2xl relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <ArrowRight className="text-white h-6 w-6" />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-1">{project.title}</h4>
                <p className="text-amber-600 font-medium">{project.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold mb-4">Client Testimonials</h3>
            <p className="text-xl text-gray-400">What our clients say about us</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="bg-slate-800 p-8 rounded-2xl">
                <div className="flex mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 text-amber-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  "Exceptional work! The team brought our vision to life with remarkable attention to detail and professionalism."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    JD
                  </div>
                  <div>
                    <div className="font-bold">John Doe</div>
                    <div className="text-gray-400 text-sm">CEO, Company Inc.</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-amber-500 to-amber-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Project?</h3>
          <p className="text-xl mb-8 opacity-90">Let's create something extraordinary together</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-white text-amber-600 hover:bg-gray-100 rounded-lg font-semibold flex items-center space-x-2 transition-all duration-300 shadow-lg">
              <Phone className="h-5 w-5" />
              <span>Call Us Now</span>
            </button>
            <button className="px-8 py-4 bg-slate-900 hover:bg-slate-800 rounded-lg font-semibold flex items-center space-x-2 transition-all duration-300">
              <Mail className="h-5 w-5" />
              <span>Send Message</span>
            </button>
          </div>
        </div>
      </section>

     
     
    </div>
  );
}