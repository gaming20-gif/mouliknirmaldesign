
// import { useState } from 'react';
// import { Menu, X, Home, Building2, Users, Briefcase, Phone, ChevronDown } from 'lucide-react';

// export default function ArchitectureNavbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   const toggleMenu = () => setIsOpen(!isOpen);
  
//   const toggleDropdown = (menu) => {
//     setActiveDropdown(activeDropdown === menu ? null : menu);
//   };

//   return (
//     <>
//     <nav className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-2xl sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-20">
//           {/* Logo */}
//           <div className="flex items-center space-x-3 group cursor-pointer">
//             <div className="bg-amber-500 p-2 rounded-lg transform group-hover:rotate-12 transition-transform duration-300">
//               <Building2 className="h-8 w-8 text-white" />
//             </div>
//             <div>
//               <h1 className="text-2xl font-bold text-white tracking-tight">ARCH<span className="text-amber-500">STUDIO</span></h1>
//               <p className="text-xs text-gray-400 tracking-wider">DESIGN & BUILD</p>
//             </div>
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-1">
//             <a to="#home" className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-300">
//               <Home className="h-4 w-4" />
//               <span className="font-medium">Home</span>
//             </a>

//             {/* Projects Dropdown */}
//             <div className="relative group">
//               <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-300">
//                 <Building2 className="h-4 w-4" />
//                 <span className="font-medium">Projects</span>
//                 <ChevronDown className="h-4 w-4" />
//               </button>
//               <div className="absolute left-0 mt-2 w-56 bg-slate-800 rounded-lg shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 -translate-y-2">
//                 <div className="py-2">
//                   <a to="#residential" className="block px-4 py-3 text-gray-300 hover:bg-slate-700 hover:text-amber-500 transition-colors duration-200">Residential</a>
//                   <a to="#commercial" className="block px-4 py-3 text-gray-300 hover:bg-slate-700 hover:text-amber-500 transition-colors duration-200">Commercial</a>
//                   <a to="#interior" className="block px-4 py-3 text-gray-300 hover:bg-slate-700 hover:text-amber-500 transition-colors duration-200">Interior Design</a>
//                   <a to="#urban" className="block px-4 py-3 text-gray-300 hover:bg-slate-700 hover:text-amber-500 transition-colors duration-200">Urban Planning</a>
//                 </div>
//               </div>
//             </div>

//             <a to="#about" className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-300">
//               <Users className="h-4 w-4" />
//               <span className="font-medium">About</span>
//             </a>

//             <a to="#services" className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-300">
//               <Briefcase className="h-4 w-4" />
//               <span className="font-medium">Services</span>
//             </a>

//             <a to="#contact" className="flex items-center space-x-2 px-4 py-2 ml-2 rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition-all duration-300 shadow-lg hover:shadow-amber-500/50">
//               <Phone className="h-4 w-4" />
//               <span className="font-medium">Contact</span>
//             </a>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={toggleMenu}
//             className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-colors duration-300"
//           >
//             {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen pb-4' : 'max-h-0'}`}>
//           <div className="flex flex-col space-y-1 pt-2">
//             <a to="#home" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-200">
//               <Home className="h-5 w-5" />
//               <span className="font-medium">Home</span>
//             </a>

//             {/* Mobile Projects Dropdown */}
//             <div>
//               <button
//                 onClick={() => toggleDropdown('projects')}
//                 className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-200"
//               >
//                 <div className="flex items-center space-x-3">
//                   <Building2 className="h-5 w-5" />
//                   <span className="font-medium">Projects</span>
//                 </div>
//                 <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${activeDropdown === 'projects' ? 'rotate-180' : ''}`} />
//               </button>
//               <div className={`overflow-hidden transition-all duration-300 ${activeDropdown === 'projects' ? 'max-h-64' : 'max-h-0'}`}>
//                 <div className="ml-6 mt-1 space-y-1">
//                   <a to="#residential" className="block px-4 py-2 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-slate-700 transition-colors duration-200">Residential</a>
//                   <a to="#commercial" className="block px-4 py-2 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-slate-700 transition-colors duration-200">Commercial</a>
//                   <a to="#interior" className="block px-4 py-2 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-slate-700 transition-colors duration-200">Interior Design</a>
//                   <a to="#urban" className="block px-4 py-2 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-slate-700 transition-colors duration-200">Urban Planning</a>
//                 </div>
//               </div>
//             </div>

//             <a to="#about" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-200">
//               <Users className="h-5 w-5" />
//               <span className="font-medium">About</span>
//             </a>

//             <a to="#services" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-200">
//               <Briefcase className="h-5 w-5" />
//               <span className="font-medium">Services</span>
//             </a>

//             <a to="#contact" className="flex items-center space-x-3 px-4 py-3 mt-2 rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition-all duration-200 shadow-lg">
//               <Phone className="h-5 w-5" />
//               <span className="font-medium">Contact Us</span>
//             </a>
//           </div>
//         </div>
//       </div>
//     </nav>
    
//     </>
//   );
// }

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Home, Building2, Users, Briefcase, Phone, ChevronDown } from 'lucide-react';

export default function ArchitectureNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-2xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="bg-amber-500 p-2 rounded-lg transform group-hover:rotate-12 transition-transform duration-300">
              <Building2 className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">
                ARCH<span className="text-amber-500">STUDIO</span>
              </h1>
              <p className="text-xs text-gray-400 tracking-wider">DESIGN & BUILD</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <Link to="/" className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-300">
              <Home className="h-4 w-4" />
              <span className="font-medium">Home</span>
            </Link>

            {/* Projects Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-300">
                <Building2 className="h-4 w-4" />
                <span className="font-medium">Projects</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-2 w-56 bg-slate-800 rounded-lg shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 -translate-y-2">
                <div className="py-2">
                  <Link to="/projects/residential" className="block px-4 py-3 text-gray-300 hover:bg-slate-700 hover:text-amber-500 transition-colors duration-200">Residential</Link>
                  <Link to="/projects/commercial" className="block px-4 py-3 text-gray-300 hover:bg-slate-700 hover:text-amber-500 transition-colors duration-200">Commercial</Link>
                  <Link to="/projects/interior" className="block px-4 py-3 text-gray-300 hover:bg-slate-700 hover:text-amber-500 transition-colors duration-200">Interior Design</Link>
                  <Link to="/projects/urban" className="block px-4 py-3 text-gray-300 hover:bg-slate-700 hover:text-amber-500 transition-colors duration-200">Urban Planning</Link>
                </div>
              </div>
            </div>

            <Link to="/about" className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-300">
              <Users className="h-4 w-4" />
              <span className="font-medium">About</span>
            </Link>

            <Link to="/services" className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-300">
              <Briefcase className="h-4 w-4" />
              <span className="font-medium">Services</span>
            </Link>

            <Link to="/contact" className="flex items-center space-x-2 px-4 py-2 ml-2 rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition-all duration-300 shadow-lg hover:shadow-amber-500/50">
              <Phone className="h-4 w-4" />
              <span className="font-medium">Contact</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-colors duration-300"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen pb-4' : 'max-h-0'}`}>
          <div className="flex flex-col space-y-1 pt-2">
            <Link to="/" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-200">
              <Home className="h-5 w-5" />
              <span className="font-medium">Home</span>
            </Link>

            {/* Mobile Projects Dropdown */}
            <div>
              <button
                onClick={() => toggleDropdown('projects')}
                className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-200"
              >
                <div className="flex items-center space-x-3">
                  <Building2 className="h-5 w-5" />
                  <span className="font-medium">Projects</span>
                </div>
                <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${activeDropdown === 'projects' ? 'rotate-180' : ''}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${activeDropdown === 'projects' ? 'max-h-64' : 'max-h-0'}`}>
                <div className="ml-6 mt-1 space-y-1">
                  <Link to="/projects/residential" className="block px-4 py-2 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-slate-700 transition-colors duration-200">Residential</Link>
                  <Link to="/projects/commercial" className="block px-4 py-2 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-slate-700 transition-colors duration-200">Commercial</Link>
                  <Link to="/projects/interior" className="block px-4 py-2 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-slate-700 transition-colors duration-200">Interior Design</Link>
                  <Link to="/projects/urban" className="block px-4 py-2 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-slate-700 transition-colors duration-200">Urban Planning</Link>
                </div>
              </div>
            </div>

            <Link to="/about" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-200">
              <Users className="h-5 w-5" />
              <span className="font-medium">About</span>
            </Link>

            <Link to="/services" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700 transition-all duration-200">
              <Briefcase className="h-5 w-5" />
              <span className="font-medium">Services</span>
            </Link>

            <Link to="/contact" className="flex items-center space-x-3 px-4 py-3 mt-2 rounded-lg bg-amber-500 text-white hover:bg-amber-600 transition-all duration-200 shadow-lg">
              <Phone className="h-5 w-5" />
              <span className="font-medium">Contact Us</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
