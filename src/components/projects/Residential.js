

// ============================================
// File: src/projects/Residential.js
// ============================================

import { Home, MapPin, Calendar, Ruler } from 'lucide-react';

export default function Residential() {
  const projects = [
    { 
      id: 1, 
      title: 'Luxury Villa', 
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', 
      description: 'Modern villa with panoramic views, infinity pool, and sustainable features',
      location: 'Hillside Estates',
      year: '2024',
      area: '8,500 sq ft'
    },
    { 
      id: 2, 
      title: 'Apartment Complex', 
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80', 
      description: 'Contemporary 50-unit living spaces with world-class amenities and green areas',
      location: 'Urban Gardens',
      year: '2023',
      area: '125,000 sq ft'
    },
    { 
      id: 3, 
      title: 'Townhouse Development', 
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', 
      description: 'Sustainable 30-unit townhouse community with parks and recreational facilities',
      location: 'Suburban Heights',
      year: '2024',
      area: '95,000 sq ft'
    },
    { 
      id: 4, 
      title: 'Penthouse Suite', 
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80', 
      description: 'Ultra-luxury penthouse with 360-degree city views and private terrace',
      location: 'Sky Tower',
      year: '2023',
      area: '12,000 sq ft'
    },
    { 
      id: 5, 
      title: 'Family Homes', 
      image: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=800&q=80', 
      description: 'Modern family homes with smart technology and energy-efficient design',
      location: 'Green Valley',
      year: '2024',
      area: '45,000 sq ft'
    },
    { 
      id: 6, 
      title: 'Beach House', 
      image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80', 
      description: 'Coastal residence with ocean views and contemporary architecture',
      location: 'Seaside Retreat',
      year: '2023',
      area: '6,800 sq ft'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Home className="h-12 w-12 text-amber-500" />
              <h1 className="text-5xl font-bold text-white">
                Residential <span className="text-amber-500">Projects</span>
              </h1>
            </div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore our portfolio of exceptional residential designs and dream home solutions
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {project.year}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-amber-500 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1 text-sm text-gray-500">
                    <Ruler className="h-4 w-4" />
                    {project.area}
                  </span>
                  {/* <button className="flex items-center gap-2 text-amber-500 font-semibold hover:text-amber-600 transition-colors duration-300 group/btn">
                    <span>View Details</span>
                    <span className="group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                  </button> */}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-12 text-center shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Build Your Dream Home?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can bring your vision to life with our expert team and innovative approach
          </p>
          <button className="px-8 py-4 bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-600 transition-all duration-300 shadow-lg hover:shadow-amber-500/50 transform hover:scale-105">
            Get In Touch
          </button>
        </div>
      </div>
    </div>
  );
}
