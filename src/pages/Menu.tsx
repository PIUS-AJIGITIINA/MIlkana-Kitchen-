import React, { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { useData } from '../hooks';
import { MenuItem } from '../types';
import FoodCard from '../components/FoodCard';
import { cn } from '../lib/utils';

export default function Menu() {
  const { menu, loading } = useData();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = useMemo(() => {
    return menu.items.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                           item.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [menu.items, search, activeCategory]);

  if (loading) return (
    <div className="h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  );

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tighter">Our Menu</h1>
        <p className="text-gray-500 max-w-lg mx-auto">Explore our wide range of delicious fast food options, from juicy burgers to crispy chicken.</p>
      </div>

      {/* Filters & Search */}
      <div className="sticky top-20 z-40 glass p-4 rounded-3xl shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search for food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary outline-none transition-all"
            />
          </div>
          
          {/* Mobile Category Toggle (Visual only for now) */}
          <button className="md:hidden flex items-center justify-center gap-2 bg-primary text-white p-4 rounded-2xl font-bold">
            <SlidersHorizontal className="w-5 h-5" />
            Categories
          </button>
        </div>

        {/* Category Bar */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
          <button 
            onClick={() => setActiveCategory('All')}
            className={cn(
              "whitespace-nowrap px-6 py-2.5 rounded-full font-bold transition-all",
              activeCategory === 'All' ? "bg-primary text-white shadow-lg shadow-red-500/30" : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
            )}
          >
            All Items
          </button>
          {menu.categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "whitespace-nowrap px-6 py-2.5 rounded-full font-bold transition-all",
                activeCategory === cat ? "bg-primary text-white shadow-lg shadow-red-500/30" : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="py-32 text-center space-y-6">
          <div className="bg-gray-100 dark:bg-gray-800 w-24 h-24 rounded-full flex items-center justify-center mx-auto">
            <Search className="w-10 h-10 text-gray-400" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">No items found</h3>
            <p className="text-gray-500">Try adjusting your search or category filters.</p>
          </div>
          <button 
            onClick={() => { setSearch(''); setActiveCategory('All'); }}
            className="btn btn-primary"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
