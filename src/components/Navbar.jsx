import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100/50">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-24">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white">
              <span className="font-bold text-lg">C</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">Callister</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-10 text-[15px] font-medium text-gray-600">
            <Link to="/services" className="hover:text-black transition-colors">Services</Link>
            <Link to="/services#consulting" className="hover:text-black transition-colors">Consulting</Link>
            <Link to="/about" className="hover:text-black transition-colors">About Us</Link>
            <a href="#contact" className="hover:text-black transition-colors">Contact</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-[15px] font-semibold text-primary px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors">Log in</button>
            <button className="bg-white border border-gray-200 text-gray-900 px-6 py-2.5 rounded-lg text-[15px] font-semibold hover:border-gray-400 transition-all shadow-sm">
              Register
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
