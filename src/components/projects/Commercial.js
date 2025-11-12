
// ============================================
// File: src/projects/Commercial.js
// ============================================

import { Building2, MapPin, Calendar, Ruler } from 'lucide-react';

export default function Commercial() {
  const projects = [
    { 
      id: 1, 
      title: 'Corporate Office Complex', 
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80', 
      description: 'Modern 15-story office building with sustainable design features and LEED certification',
      location: 'Downtown District',
      year: '2024',
      area: '50,000 sq ft'
    },
    { 
      id: 2, 
      title: 'Retail Shopping Center', 
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80', 
      description: 'Contemporary retail space with natural lighting, open concept, and smart building technology',
      location: 'City Center',
      year: '2023',
      area: '75,000 sq ft'
    },
    { 
      id: 3, 
      title: 'Hotel & Conference Center', 
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', 
      description: 'Luxury 5-star hotel with state-of-the-art conference facilities and 200 rooms',
      location: 'Business District',
      year: '2024',
      area: '120,000 sq ft'
    },
    { 
      id: 4, 
      title: 'Tech Campus', 
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80', 
      description: 'Innovation hub with collaborative workspaces and modern amenities',
      location: 'Tech Park',
      year: '2023',
      area: '85,000 sq ft'
    },
    { 
      id: 5, 
      title: 'Medical Center', 
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80', 
      description: 'State-of-the-art healthcare facility with advanced medical infrastructure',
      location: 'Healthcare District',
      year: '2024',
      area: '95,000 sq ft'
    },
    { 
      id: 6, 
      title: 'Banking Headquarters', 
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80', 
      description: 'Premium financial institution building with high-security features',
      location: 'Financial Quarter',
      year: '2023',
      area: '60,000 sq ft'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Building2 className="h-12 w-12 text-amber-500" />
              <h1 className="text-5xl font-bold text-white">
                Commercial <span className="text-amber-500">Projects</span>
              </h1>
            </div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore our portfolio of exceptional commercial designs and innovative business solutions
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
            Interested in Our Commercial Services?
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

