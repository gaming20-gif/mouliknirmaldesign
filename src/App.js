import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Residential from './components/projects/Residential';
import Commercial from './components/projects/Commercial';
import Interior from './components/projects/Interior';
import Urban from './components/projects/Urban';
import Footer from './components/Footer'
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />

        {/* Projects */}
        <Route path="/projects/residential" element={<Residential />} />
        <Route path="/projects/commercial" element={<Commercial />} />
        <Route path="/projects/interior" element={<Interior />} />
        <Route path="/projects/urban" element={<Urban />} />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
