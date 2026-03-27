import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Moon, Sun, UtensilsCrossed } from 'lucide-react';
import { cn, isOpen } from '../lib/utils';
import { useCart, useData } from '../hooks';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const { cart } = useCart();
  const { settings } = useData();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const open = settings ? isOpen(settings.hours) : false;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Deals', path: '/#deals' },
    { name: 'Reviews', path: '/#reviews' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-3",
      isScrolled ? "glass shadow-lg py-2" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <UtensilsCrossed className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-extrabold tracking-tighter text-primary">
            {settings?.business.name || "FlameGrill"}
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={cn(
                "nav-link",
                location.pathname === link.path && "text-primary font-bold"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <Link to="/cart" className="relative p-2 group">
            <ShoppingCart className="w-6 h-6 group-hover:text-primary transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce-subtle">
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/menu" className="hidden lg:block btn btn-primary py-2 px-6">
            Order Now
          </Link>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={cn(
        "fixed inset-0 bg-dark-bg/95 z-[60] transition-transform duration-500 flex flex-col items-center justify-center gap-8",
        isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <button 
          className="absolute top-6 right-6 p-2 text-white"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X className="w-8 h-8" />
        </button>

        {navLinks.map(link => (
          <Link 
            key={link.name} 
            to={link.path} 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-3xl font-display font-bold text-white hover:text-primary transition-colors"
          >
            {link.name}
          </Link>
        ))}
        
        <Link 
          to="/menu" 
          onClick={() => setIsMobileMenuOpen(false)}
          className="btn btn-primary text-xl px-12"
        >
          Order Now
        </Link>
        
        <div className="mt-8 flex items-center gap-2">
          <div className={cn("w-3 h-3 rounded-full", open ? "bg-green-500" : "bg-red-500")} />
          <span className="text-white font-medium">
            {open ? "🕐 Open Now" : "🔴 Closed"}
          </span>
        </div>
      </div>
    </nav>
  );
}
