import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Phone, MapPin, Clock } from 'lucide-react';
import { useData } from '../hooks';

export default function Footer() {
  const { settings } = useData();
  
  if (!settings) return null;

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <Link to="/" className="text-3xl font-display font-extrabold text-primary">
            {settings.business.name}
          </Link>
          <p className="text-gray-600 dark:text-gray-400 max-w-xs">
            {settings.business.tagline} We serve the best fast food in town with speed and quality.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:text-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:text-primary transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:text-primary transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-bold mb-6">Quick Links</h4>
          <ul className="space-y-3">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link to="/menu" className="hover:text-primary transition-colors">Menu</Link></li>
            <li><Link to="/cart" className="hover:text-primary transition-colors">Your Cart</Link></li>
            <li><Link to="/admin" className="hover:text-primary transition-colors">Admin Login</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span className="text-gray-600 dark:text-gray-400">{settings.business.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <span className="text-gray-600 dark:text-gray-400">{settings.business.phone}</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary shrink-0" />
              <span className="text-gray-600 dark:text-gray-400">{settings.business.estimated_delivery_minutes} min delivery</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-xl font-bold mb-6">Newsletter</h4>
          <p className="text-gray-600 dark:text-gray-400 mb-4">Subscribe to get the latest deals and offers.</p>
          <form className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full px-4 py-2 w-full focus:outline-none focus:border-primary"
            />
            <button className="btn btn-primary py-2 px-4 text-sm">Join</button>
          </form>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} {settings.business.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
