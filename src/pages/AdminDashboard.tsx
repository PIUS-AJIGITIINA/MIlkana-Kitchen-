import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Utensils, List, Tag, Star, Settings, LogOut, 
  Plus, Edit2, Trash2, Save, Download, Upload, Check, X, Image as ImageIcon
} from 'lucide-react';
import { useData } from '../hooks';
import { MenuItem, BusinessSettings } from '../types';
import { cn, formatPrice } from '../lib/utils';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { menu, settings, setMenu, setSettings, loading } = useData();
  const [activeTab, setActiveTab] = useState('menu');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    if (sessionStorage.getItem('admin_auth') !== 'true') {
      navigate('/admin');
    }
  }, [navigate]);

  if (loading || !settings) return (
    <div className="h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  );

  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth');
    navigate('/admin');
  };

  const saveMenu = async (newMenu: typeof menu) => {
    try {
      const res = await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMenu)
      });
      if (res.ok) {
        setMenu(newMenu);
        toast.success("Menu updated successfully");
      }
    } catch (err) {
      toast.error("Failed to save menu");
    }
  };

  const saveSettings = async (newSettings: BusinessSettings) => {
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings)
      });
      if (res.ok) {
        setSettings(newSettings);
        toast.success("Settings updated successfully");
      }
    } catch (err) {
      toast.error("Failed to save settings");
    }
  };

  const tabs = [
    { id: 'menu', name: 'Menu Items', icon: Utensils },
    { id: 'categories', name: 'Categories', icon: List },
    { id: 'deals', name: 'Deals', icon: Tag },
    { id: 'reviews', name: 'Reviews', icon: Star },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-card-dark border-r border-gray-200 dark:border-gray-800 flex flex-col">
        <div className="p-8">
          <h1 className="text-2xl font-display font-extrabold text-primary">Admin Panel</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all",
                activeTab === tab.id 
                  ? "bg-primary text-white shadow-lg shadow-red-500/20" 
                  : "text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
              )}
            >
              <tab.icon className="w-5 h-5" />
              {tab.name}
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-12 overflow-y-auto h-screen">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-4xl font-display font-extrabold">{tabs.find(t => t.id === activeTab)?.name}</h2>
              <p className="text-gray-500">Manage your {activeTab} information here.</p>
            </div>
            
            {activeTab === 'menu' && (
              <button 
                onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
                className="btn btn-primary flex items-center gap-2"
              >
                <Plus className="w-5 h-5" /> Add New Item
              </button>
            )}
          </div>

          {activeTab === 'menu' && (
            <div className="bg-white dark:bg-card-dark rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-800">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 text-sm uppercase tracking-wider">
                    <th className="px-6 py-4 font-bold">Item</th>
                    <th className="px-6 py-4 font-bold">Category</th>
                    <th className="px-6 py-4 font-bold">Price</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                    <th className="px-6 py-4 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {menu.items.map(item => (
                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img src={item.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <div className="font-bold">{item.name}</div>
                            <div className="text-xs text-gray-500 line-clamp-1">{item.description}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-bold">{item.category}</span>
                      </td>
                      <td className="px-6 py-4 font-bold text-primary">{formatPrice(item.price)}</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                          item.in_stock ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                        )}>
                          {item.in_stock ? "In Stock" : "Out of Stock"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => { setEditingItem(item); setIsModalOpen(true); }}
                            className="p-2 text-gray-400 hover:text-primary transition-colors"
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => {
                              if (confirm("Delete this item?")) {
                                saveMenu({ ...menu, items: menu.items.filter(i => i.id !== item.id) });
                              }
                            }}
                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="card p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Business Name</label>
                  <input 
                    type="text" 
                    value={settings.business.name}
                    onChange={e => setSettings({...settings, business: {...settings.business, name: e.target.value}})}
                    className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Tagline</label>
                  <input 
                    type="text" 
                    value={settings.business.tagline}
                    onChange={e => setSettings({...settings, business: {...settings.business, tagline: e.target.value}})}
                    className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">WhatsApp Number</label>
                  <input 
                    type="text" 
                    value={settings.business.whatsapp}
                    onChange={e => setSettings({...settings, business: {...settings.business, whatsapp: e.target.value}})}
                    className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Delivery Fee</label>
                  <input 
                    type="number" 
                    value={settings.business.delivery_fee}
                    onChange={e => setSettings({...settings, business: {...settings.business, delivery_fee: Number(e.target.value)}})}
                    className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
              </div>
              
              <button 
                onClick={() => saveSettings(settings)}
                className="btn btn-primary flex items-center gap-2 px-12"
              >
                <Save className="w-5 h-5" /> Save Changes
              </button>
            </div>
          )}
          
          {/* Other tabs would be implemented similarly */}
          {(activeTab === 'categories' || activeTab === 'deals' || activeTab === 'reviews') && (
            <div className="py-20 text-center space-y-4 bg-white dark:bg-card-dark rounded-3xl border border-dashed border-gray-200 dark:border-gray-800">
              <div className="bg-gray-50 dark:bg-gray-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <LayoutDashboard className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold">Tab Content Coming Soon</h3>
              <p className="text-gray-500">This section is currently under development.</p>
            </div>
          )}
        </div>
      </main>

      {/* Menu Item Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-card-dark rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
              <h3 className="text-2xl font-display font-extrabold">
                {editingItem ? "Edit Menu Item" : "Add New Menu Item"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form className="p-8 space-y-6 max-h-[70vh] overflow-y-auto" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const newItem: MenuItem = {
                id: editingItem?.id || `item_${Date.now()}`,
                name: formData.get('name') as string,
                category: formData.get('category') as string,
                price: Number(formData.get('price')),
                description: formData.get('description') as string,
                image: formData.get('image') as string || "https://picsum.photos/seed/food/400/300",
                tags: (formData.get('tags') as string).split(',').map(t => t.trim()).filter(Boolean),
                featured: formData.get('featured') === 'on',
                in_stock: formData.get('in_stock') === 'on'
              };
              
              const newItems = editingItem 
                ? menu.items.map(i => i.id === newItem.id ? newItem : i)
                : [...menu.items, newItem];
                
              saveMenu({ ...menu, items: newItems });
              setIsModalOpen(false);
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Item Name</label>
                  <input name="name" defaultValue={editingItem?.name} required className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Category</label>
                  <select name="category" defaultValue={editingItem?.category} className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary">
                    {menu.categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Price</label>
                  <input name="price" type="number" step="0.01" defaultValue={editingItem?.price} required className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Image URL</label>
                  <input name="image" defaultValue={editingItem?.image} className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Description</label>
                <textarea name="description" defaultValue={editingItem?.description} className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary min-h-[100px]" />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Tags (comma separated)</label>
                <input name="tags" defaultValue={editingItem?.tags.join(', ')} placeholder="Popular, Spicy, New" className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary" />
              </div>
              
              <div className="flex gap-8">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" name="featured" defaultChecked={editingItem?.featured} className="w-5 h-5 accent-primary" />
                  <span className="font-bold">Featured Item</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" name="in_stock" defaultChecked={editingItem?.in_stock ?? true} className="w-5 h-5 accent-primary" />
                  <span className="font-bold">In Stock</span>
                </label>
              </div>
              
              <div className="pt-6 flex gap-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 btn bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white">Cancel</button>
                <button type="submit" className="flex-1 btn btn-primary">Save Item</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
