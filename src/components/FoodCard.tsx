import React from 'react';
import { ShoppingCart, Flame, Star, Zap } from 'lucide-react';
import { MenuItem } from '../types';
import { formatPrice } from '../lib/utils';
import { useCart } from '../hooks';
import { toast } from 'sonner';

interface FoodCardProps {
  item: MenuItem;
}

const FoodCard: React.FC<FoodCardProps> = ({ item }) => {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(item);
    toast.success(`Added ${item.name} to cart!`, {
      icon: <ShoppingCart className="w-4 h-4" />,
    });
  };

  return (
    <div className="card group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={item.image || "https://picsum.photos/seed/food/400/300"} 
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {item.tags.map(tag => (
            <span key={tag} className="flex items-center gap-1 bg-white/90 dark:bg-dark-bg/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm">
              {tag === 'Spicy' && <Flame className="w-3 h-3 text-red-500" />}
              {tag === 'Popular' && <Star className="w-3 h-3 text-yellow-500" />}
              {tag === 'New' && <Zap className="w-3 h-3 text-blue-500" />}
              {tag}
            </span>
          ))}
        </div>
        
        {!item.in_stock && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-white text-black font-bold px-4 py-2 rounded-full transform -rotate-12">
              SOLD OUT
            </span>
          </div>
        )}
      </div>
      
      <div className="p-5 space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-widest">{item.category}</span>
            <h3 className="text-lg font-bold leading-tight mt-1">{item.name}</h3>
          </div>
          <span className="text-xl font-black text-secondary">{formatPrice(item.price)}</span>
        </div>
        
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
          {item.description}
        </p>
        
        <button 
          onClick={handleAdd}
          disabled={!item.in_stock}
          className="w-full btn btn-primary py-2.5 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default FoodCard;
