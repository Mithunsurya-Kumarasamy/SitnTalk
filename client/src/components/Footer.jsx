import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, MessageSquare, ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-cafe-charcoal text-cafe-cream pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="text-3xl font-serif font-bold tracking-tight mb-4 inline-block">
            sitNtalk
          </Link>
          <p className="text-cafe-beige text-sm max-w-xs leading-relaxed">
            SIT. SIP. TALK.<br/>
            Good coffee. Great food. Better conversations.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-serif font-semibold text-lg mb-6">Explore</h4>
          <ul className="space-y-3">
            <li><Link to="/" className="text-cafe-beige hover:text-white transition-colors text-sm">Home</Link></li>
            <li><Link to="/menu" className="text-cafe-beige hover:text-white transition-colors text-sm">Menu</Link></li>
            <li><Link to="/about" className="text-cafe-beige hover:text-white transition-colors text-sm">About</Link></li>
            <li><Link to="/gallery" className="text-cafe-beige hover:text-white transition-colors text-sm">Gallery</Link></li>
            <li><Link to="/reservation" className="text-cafe-beige hover:text-white transition-colors text-sm">Reservations</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-serif font-semibold text-lg mb-6">Visit Us</h4>
          <ul className="space-y-3 text-cafe-beige text-sm">
            <li>[CAFÉ ADDRESS]</li>
            <li>[PHONE NUMBER]</li>
            <li>[EMAIL]</li>
            <li className="pt-2">[OPENING HOURS]</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-serif font-semibold text-lg mb-6">Connect</h4>
          <div className="flex space-x-4">
            <a href="[FACEBOOK URL]" target="_blank" rel="noopener noreferrer" className="bg-cafe-brown p-2 rounded-full hover:bg-cafe-caramel transition-colors">
              <Globe size={20} />
            </a>
            <a href={`https://twitter.com`} target="_blank" rel="noopener noreferrer" className="bg-cafe-brown p-2 rounded-full hover:bg-[#1DA1F2] transition-colors">
              <MessageSquare size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-400 text-sm mb-4 md:mb-0">
          © 2026 sitNtalk. All rights reserved.
        </p>
        <div className="flex space-x-6 text-sm text-gray-400">
          <Link to="/admin/login" className="hover:text-white transition-colors">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
