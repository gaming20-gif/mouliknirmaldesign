
import {  Building2, Phone, Mail, MapPin } from 'lucide-react';

export default function ArchitectureWebsite() {
 
    
  
  return (
    
<>

      {/* Footer */}
      <footer className="bg-slate-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Building2 className="h-8 w-8 text-amber-500" />
                <span className="text-xl font-bold text-white">ARCHSTUDIO</span>
              </div>
              <p className="text-sm">Creating architectural excellence since 2010</p>
            </div>
            <div>
              <h5 className="text-white font-bold mb-4">Quick Links</h5>
              <div className="space-y-2">
                <a href="#home" className="block hover:text-amber-500 transition-colors">Home</a>
                <a href="#projects" className="block hover:text-amber-500 transition-colors">Projects</a>
                <a href="#about" className="block hover:text-amber-500 transition-colors">About</a>
              </div>
            </div>
            <div>
              <h5 className="text-white font-bold mb-4">Services</h5>
              <div className="space-y-2">
                <a href="#" className="block hover:text-amber-500 transition-colors">Residential</a>
                <a href="#" className="block hover:text-amber-500 transition-colors">Commercial</a>
                <a href="#" className="block hover:text-amber-500 transition-colors">Interior Design</a>
              </div>
            </div>
            <div>
              <h5 className="text-white font-bold mb-4">Contact</h5>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>123 Design Street</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+1 234 567 8900</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>info@archstudio.com</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2025 ArchStudio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    
    </>
  );
}