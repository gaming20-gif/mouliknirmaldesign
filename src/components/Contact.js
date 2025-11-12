import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ArchitectureContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Let's Create
              <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Something Extraordinary
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Transform your vision into architectural masterpieces. We're here to bring your ideas to life.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-12">
      
          <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
             <h2 className="text-3xl font-bold text-white mb-8"></h2>
            
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56361.51854513671!2d69.62772034302193!3d23.250734077448573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3950e209000b6f17%3A0x7077f358af0774a6!2sBhuj%2C%20Gujarat!5e1!3m2!1sen!2sin!4v1759409340395!5m2!1sen!2sin" width="600" height="450" style={{border:"0"}}allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>

          {/* Contact Information 
          <div className="space-y-8">
            {/* Contact Cards 
            <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition group">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-purple-500 p-4 rounded-2xl group-hover:scale-110 transition">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
                  <p className="text-slate-300 mb-1">info@architecture.studio</p>
                  <p className="text-slate-300">projects@architecture.studio</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition group">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-green-500 to-teal-500 p-4 rounded-2xl group-hover:scale-110 transition">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
                  <p className="text-slate-300 mb-1">+1 (555) 123-4567</p>
                  <p className="text-slate-400 text-sm">Mon-Fri: 9AM - 6PM EST</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition group">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-orange-500 to-red-500 p-4 rounded-2xl group-hover:scale-110 transition">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Visit Us</h3>
                  <p className="text-slate-300 mb-1">123 Design Avenue</p>
                  <p className="text-slate-300">New York, NY 10001</p>
                </div>
              </div>
            </div>

            {/* Additional Info 
            <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-4">Office Hours</h3>
              <div className="space-y-2 text-slate-300">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-semibold text-white">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-semibold text-white">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-semibold text-white">Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
  <div className="grid lg:grid-cols-2 gap-12">

    {/* Map Section */}
    <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-6 border border-white/10 shadow-2xl overflow-hidden">
      <h2 className="text-3xl font-bold text-white mb-8 text-center md:text-left">
        Our Location
      </h2>
      <div className="w-full h-80 md:h-[500px] rounded-2xl overflow-hidden shadow-inner">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56361.51854513671!2d69.62772034302193!3d23.250734077448573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3950e209000b6f17%3A0x7077f358af0774a6!2sBhuj%2C%20Gujarat!5e1!3m2!1sen!2sin!4v1759409340395!5m2!1sen!2sin"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>

    {/* Contact Info */}
    <div className="space-y-8">
      
      {/* Contact Cards */}
      {[
        {
          icon: "Mail",
          title: "Email Us",
          lines: ["info@architecture.studio", "projects@architecture.studio"],
          gradient: "from-blue-500 to-purple-500"
        },
        {
          icon: "Phone",
          title: "Call Us",
          lines: ["+1 (555) 123-4567", "Mon-Fri: 9AM - 6PM EST"],
          gradient: "from-green-500 to-teal-500"
        },
        {
          icon: "MapPin",
          title: "Visit Us",
          lines: ["123 Design Avenue", "New York, NY 10001"],
          gradient: "from-orange-500 to-red-500"
        }
      ].map((item, index) => (
        <div
          key={index}
          className="bg-white/5 backdrop-blur-lg rounded-3xl p-6 md:p-8 border border-white/10 hover:bg-white/10 transition-transform transform hover:scale-105 duration-300 group"
        >
          <div className="flex items-start gap-4">
            <div className={`bg-gradient-to-br ${item.gradient} p-4 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
              {item.icon === "Mail" && <Mail className="w-6 h-6" />}
              {item.icon === "Phone" && <Phone className="w-6 h-6" />}
              {item.icon === "MapPin" && <MapPin className="w-6 h-6" />}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              {item.lines.map((line, idx) => (
                <p key={idx} className={`text-slate-300 ${idx === 1 && item.title === "Call Us" ? "text-sm text-slate-400" : ""}`}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Office Hours */}
      <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-lg rounded-3xl p-6 md:p-8 border border-white/10">
        <h3 className="text-2xl font-bold text-white mb-4">Office Hours</h3>
        <div className="space-y-2 text-slate-300">
          <div className="flex justify-between">
            <span>Monday - Friday</span>
            <span className="font-semibold text-white">9:00 AM - 6:00 PM</span>
          </div>
          <div className="flex justify-between">
            <span>Saturday</span>
            <span className="font-semibold text-white">10:00 AM - 4:00 PM</span>
          </div>
          <div className="flex justify-between">
            <span>Sunday</span>
            <span className="font-semibold text-white">Closed</span>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>

    </div>
  );
}