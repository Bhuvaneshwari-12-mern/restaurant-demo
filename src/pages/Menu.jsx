import { useState } from 'react';
import { menuItems } from '../data/menu';
import { ShoppingBag } from 'lucide-react';

export default function Menu() {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];
  
  const filteredItems = activeTab === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeTab);

  return (
    <div className="pt-32 pb-24 bg-[#0a0a0a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">Our Menu</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Crafted with the finest ingredients.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-8 py-2.5 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-300 ${
                activeTab === cat 
                  ? 'bg-[#C5A880] text-[#0a0a0a] shadow-[0_0_20px_rgba(197,168,128,0.4)] scale-105' 
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-[#151515] rounded-3xl overflow-hidden border border-white/5 hover:border-[#C5A880]/50 shadow-2xl transition-all duration-500 group flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515] to-transparent opacity-80"></div>
                <div className="absolute top-4 right-4 bg-[#C5A880] text-[#0a0a0a] px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
                  ${item.price}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-serif font-bold text-white mb-3">{item.name}</h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed">{item.description}</p>
                <button className="w-full py-3.5 bg-white/5 border border-white/10 hover:bg-[#C5A880] hover:border-[#C5A880] hover:text-[#0a0a0a] text-white rounded-xl font-bold uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center gap-2">
                  <ShoppingBag size={16} /> Add to Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}