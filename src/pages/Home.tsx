import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Utensils, Clock, MapPin, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useData } from '../hooks';
import { formatPrice, isOpen } from '../lib/utils';
import { MenuItem } from '../types';
import FoodCard from '../components/FoodCard';
import { motion } from 'framer-motion';

export default function Home() {
  const { menu, settings, loading } = useData();
  const [activeReview, setActiveReview] = React.useState(0);

  if (loading || !settings) return (
    <div className="h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  );

  const featuredItems = menu.items.filter(i => i.featured);
  const open = isOpen(settings.hours);

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 px-4 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 transform translate-x-1/4 -z-10" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-sm border border-gray-100 dark:border-gray-700">
              <div className={cn("w-2 h-2 rounded-full", open ? "bg-green-500" : "bg-red-500")} />
              <span className="text-xs font-bold uppercase tracking-wider">
                {open ? "🕐 Open Now" : "🔴 Closed"}
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-display font-extrabold leading-[0.9] tracking-tighter">
              {settings.business.tagline.split(' ').map((word, i) => (
                <span key={i} className={i === 0 ? "text-primary block" : "block"}>{word} </span>
              ))}
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-lg leading-relaxed">
              Experience the boldest flavors in town. Fresh ingredients, secret recipes, and lightning-fast delivery to your doorstep.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link to="/menu" className="btn btn-primary text-lg px-8 py-4 flex items-center gap-2">
                Build Your Order <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#deals" className="btn bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 text-lg px-8 py-4">
                See Today's Deals
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-accent/20 rounded-full blur-3xl -z-10" />
            <img 
              src="https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800" 
              alt="Fried Rice"
              className="w-full max-w-2xl mx-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)] animate-bounce-subtle rounded-[3rem]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Daily Deals */}
      <section id="deals" className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="text-primary font-bold uppercase tracking-widest text-sm">Limited Time</span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold">Hot Daily Deals</h2>
          </div>
          <p className="text-gray-500 max-w-xs">Grab these mouth-watering combos before they're gone!</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {settings.deals.map(deal => (
            <div key={deal.id} className="relative group overflow-hidden rounded-3xl bg-primary text-white p-8 h-64 flex flex-col justify-between shadow-xl">
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 transform translate-x-1/4 -z-0">
                <img src={deal.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              
              <div className="relative z-10 space-y-2">
                <h3 className="text-3xl font-display font-extrabold leading-tight">{deal.title}</h3>
                <div className="flex items-center gap-3">
                  <span className="text-xl line-through opacity-60">{formatPrice(deal.original_price)}</span>
                  <span className="text-3xl font-black text-accent">{formatPrice(deal.deal_price)}</span>
                </div>
              </div>
              
              <Link to="/menu" className="relative z-10 w-fit bg-white text-primary font-bold px-6 py-2 rounded-full hover:bg-accent hover:text-gray-900 transition-colors">
                Claim Deal
              </Link>
            </div>
          ))}
          {settings.deals.length === 0 && (
            <div className="col-span-full py-12 text-center bg-gray-100 dark:bg-gray-800 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
              <p className="text-gray-500 font-medium">No active deals today. Check back soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Items */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-extrabold">Fan Favourites</h2>
            <p className="text-gray-500 max-w-xl mx-auto">The items our customers can't get enough of. Hand-picked and guaranteed to satisfy.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link to="/menu" className="btn btn-secondary px-12 py-4 text-lg">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Slider */}
      <section id="reviews" className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-white dark:bg-card-dark rounded-[3rem] p-12 md:p-20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-10 left-10 text-primary/10">
            <Utensils className="w-40 h-40" />
          </div>
          
          <div className="relative z-10 text-center space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-display font-extrabold">What Our Foodies Say</h2>
              <div className="flex justify-center gap-1">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-accent text-accent" />)}
              </div>
            </div>
            
            <div className="min-h-[200px] flex items-center justify-center">
              {settings.reviews.length > 0 ? (
                <motion.div 
                  key={activeReview}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6 max-w-2xl"
                >
                  <p className="text-2xl md:text-3xl font-medium italic leading-relaxed">
                    "{settings.reviews[activeReview].quote}"
                  </p>
                  <div>
                    <h4 className="text-xl font-bold text-primary">{settings.reviews[activeReview].name}</h4>
                    <p className="text-gray-500">{settings.reviews[activeReview].date}</p>
                  </div>
                </motion.div>
              ) : (
                <p>No reviews yet. Be the first to leave one!</p>
              )}
            </div>
            
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => setActiveReview(prev => prev === 0 ? settings.reviews.length - 1 : prev - 1)}
                className="p-3 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-primary hover:text-white transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setActiveReview(prev => (prev + 1) % settings.reviews.length)}
                className="p-3 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-primary hover:text-white transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="rounded-[2rem] overflow-hidden h-[400px] shadow-xl">
          <iframe 
            src={settings.business.maps_embed_url}
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
          />
        </div>
        
        <div className="space-y-8 flex flex-col justify-center">
          <div className="space-y-4">
            <h2 className="text-4xl font-display font-extrabold">Find Us & Hours</h2>
            <div className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
              <MapPin className="w-6 h-6 text-primary shrink-0" />
              <p className="text-lg">{settings.business.address}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {settings.hours.map(h => (
              <div key={h.day} className={cn(
                "flex justify-between p-4 rounded-2xl border",
                h.active ? "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700" : "bg-gray-100 dark:bg-gray-900 border-transparent opacity-50"
              )}>
                <span className="font-bold">{h.day}</span>
                <span className="text-gray-500">{h.active ? `${h.open} - ${h.close}` : "Closed"}</span>
              </div>
            ))}
          </div>
          
          <button className="btn btn-primary w-fit px-12">Get Directions</button>
        </div>
      </section>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
