import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, MessageSquare, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-cafe-charcoal/80 backdrop-blur-md text-cafe-cream pt-24 pb-12 px-4 sm:px-6 lg:px-8 border-t border-white/10 z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        {/* Brand */}
        <div className="col-span-1 md:col-span-5 flex flex-col justify-center">
          <Link to="/" className="text-4xl md:text-5xl font-serif font-bold tracking-tight mb-4 inline-block text-white">
            SIT<span className="lowercase">n</span>TALK
          </Link>
          <p className="text-cafe-beige text-lg font-serif italic mb-8">
            Coffee. Conversations. Moments.
          </p>
          <div className="flex space-x-6 text-white/70">
            <a href="#" className="hover:text-cafe-caramel transition-colors">
              <Globe size={24} />
            </a>
            <a href="#" className="hover:text-cafe-caramel transition-colors">
              <MessageSquare size={24} />
            </a>
            <a href="#" className="hover:text-cafe-caramel transition-colors">
              <MapPin size={24} />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="col-span-1 md:col-span-3">
          <h4 className="font-sans tracking-widest uppercase text-sm mb-8 text-white/50">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link to="/" className="text-cafe-cream hover:text-cafe-caramel transition-colors text-sm uppercase tracking-wider">Home</Link></li>
            <li><Link to="/menu" className="text-cafe-cream hover:text-cafe-caramel transition-colors text-sm uppercase tracking-wider">Menu</Link></li>
            <li><Link to="/about" className="text-cafe-cream hover:text-cafe-caramel transition-colors text-sm uppercase tracking-wider">About</Link></li>
            <li><Link to="/reservation" className="text-cafe-cream hover:text-cafe-caramel transition-colors text-sm uppercase tracking-wider">Reservation</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="col-span-1 md:col-span-4">
          <h4 className="font-sans tracking-widest uppercase text-sm mb-8 text-white/50">Visit Us</h4>
          <ul className="space-y-4 text-cafe-cream font-light text-sm leading-relaxed">
            <li>123 Premium Avenue, Coffee District<br/>City, State 12345</li>
            <li>hello@sitntalkcafe.com<br/>+91 98765 43210</li>
            <li className="pt-2 text-cafe-caramel font-medium">Mon - Sun: 8:00 AM - 11:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs tracking-widest text-white/40 font-light text-center md:text-left">
        <p className="mb-6 md:mb-0 uppercase">
          © 2026 SIT<span className="lowercase">n</span>TALK. All rights reserved.
        </p>
        <div className="flex flex-wrap justify-center gap-4 md:space-x-8 md:gap-0 uppercase">
          <Link to="/admin/login" className="hover:text-cafe-cream transition-colors">Admin Login</Link>
          <a href="#" className="hover:text-cafe-cream transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cafe-cream transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
