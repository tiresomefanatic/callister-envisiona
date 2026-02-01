import React from 'react';
import { Globe, Megaphone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20 border-b border-gray-800 pb-12">
          <div className="lg:col-span-1">
             <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black">
                  <span className="font-bold text-lg">C</span>
                </div>
                <span className="font-bold text-xl tracking-tight">Callister</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-xs">
                Empowering Excellence in Workforce Development and Strategic Consulting. Your Partner for Success.
              </p>
              <div className="flex gap-4">
                 <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-colors cursor-pointer">
                    <Globe size={14} />
                 </div>
                 <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-colors cursor-pointer">
                    <Megaphone size={14} />
                 </div>
              </div>
          </div>

          <div>
             <h4 className="font-bold text-sm mb-6 text-gray-200">Company Info</h4>
             <ul className="space-y-4 text-sm text-gray-500">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Legal</a></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-sm mb-6 text-gray-200">Services</h4>
             <ul className="space-y-4 text-sm text-gray-500">
                <li><Link to="/services" className="hover:text-white transition-colors">Management Consulting</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Data & AI</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Web Development</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Digital Marketing</Link></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-sm mb-6 text-gray-200">Learn More</h4>
             <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Events</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
             </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>© 2026 Callister Consulting. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
             <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
