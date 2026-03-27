import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';
import { useCart, useData } from '../hooks';
import { formatPrice } from '../lib/utils';
import { toast } from 'sonner';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, subtotal, clearCart } = useCart();
  const { settings } = useData();
  const [isOrdered, setIsOrdered] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    notes: ''
  });

  if (isOrdered) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-md w-full text-center space-y-8 bg-white dark:bg-card-dark p-12 rounded-[3rem] shadow-2xl">
          <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto text-green-500">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-display font-extrabold">Order Placed!</h1>
            <p className="text-gray-500">Your order has been sent to WhatsApp. We'll contact you shortly to confirm delivery.</p>
          </div>
          <Link to="/" className="btn btn-primary w-full block">Back to Home</Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 space-y-8">
        <div className="w-48 h-48 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
          <ShoppingBag className="w-24 h-24 text-gray-300" />
        </div>
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-display font-extrabold">Your cart is empty</h1>
          <p className="text-gray-500">Looks like you haven't added any deliciousness yet.</p>
        </div>
        <Link to="/menu" className="btn btn-primary px-12 py-4 text-lg">
          Browse Menu
        </Link>
      </div>
    );
  }

  const deliveryFee = settings?.business.delivery_fee || 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Build WhatsApp message
    const itemsList = cart.map(item => `- ${item.name} x${item.quantity} — ${formatPrice(item.price * item.quantity)}`).join('\n');
    const message = `🍔 *NEW ORDER*\n——————————\n📋 *Items:*\n${itemsList}\n——————————\n💰 *Total: ${formatPrice(total)}*\n👤 *Name:* ${formData.name}\n📞 *Phone:* ${formData.phone}\n📍 *Address:* ${formData.address}\n📝 *Notes:* ${formData.notes || 'None'}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${settings?.business.whatsapp.replace('+', '')}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    setIsOrdered(true);
    clearCart();
  };

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <Link to="/menu" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tighter">Your Order</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map(item => (
            <div key={item.id} className="card p-4 flex gap-4 items-center">
              <img 
                src={item.image || "https://picsum.photos/seed/food/100/100"} 
                alt={item.name}
                className="w-24 h-24 object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 space-y-1">
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-primary font-black">{formatPrice(item.price)}</p>
              </div>
              
              <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 rounded-full px-3 py-1">
                <button 
                  onClick={() => updateQuantity(item.id, -1)}
                  className="p-1 hover:text-primary transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold w-6 text-center">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, 1)}
                  className="p-1 hover:text-primary transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              
              <button 
                onClick={() => removeFromCart(item.id)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
          
          <button 
            onClick={() => clearCart()}
            className="text-gray-500 font-medium hover:text-red-500 transition-colors flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" /> Clear Cart
          </button>
        </div>

        {/* Summary & Checkout */}
        <div className="space-y-8">
          <div className="card p-8 space-y-6">
            <h2 className="text-2xl font-bold">Order Summary</h2>
            
            <div className="space-y-4 text-gray-600 dark:text-gray-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900 dark:text-white">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="font-bold text-gray-900 dark:text-white">{formatPrice(deliveryFee)}</span>
              </div>
              <div className="h-px bg-gray-100 dark:bg-gray-800" />
              <div className="flex justify-between text-xl text-gray-900 dark:text-white">
                <span className="font-bold">Total</span>
                <span className="font-black text-primary">{formatPrice(total)}</span>
              </div>
            </div>

            <form onSubmit={handlePlaceOrder} className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary outline-none"
                  placeholder="024 123 4567"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Delivery Address</label>
                <textarea 
                  required
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary outline-none min-h-[100px]"
                  placeholder="House No, Street Name, Area"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Order Notes (Optional)</label>
                <input 
                  type="text" 
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                  className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary outline-none"
                  placeholder="Extra sauce, no onions, etc."
                />
              </div>
              
              <button 
                type="submit"
                className="w-full btn btn-primary py-4 text-lg flex items-center justify-center gap-3 mt-6"
              >
                <Send className="w-5 h-5" /> Place Order via WhatsApp
              </button>
            </form>
          </div>
          
          <p className="text-center text-xs text-gray-500">
            By placing an order, you agree to our terms and conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
