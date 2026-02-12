import React, { useState } from 'react';
import { MENU_ITEMS } from '../data/menuData';
import { MenuCategory } from '../types';

const categories = Object.values(MenuCategory);

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>(MenuCategory.COMBOS);

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-navy-900 min-h-screen relative">
      {/* Abstract Neon Lines Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-10 w-full h-1 bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-20 transform -rotate-12"></div>
          <div className="absolute bottom-1/3 -right-10 w-full h-1 bg-gradient-to-r from-transparent via-neon-blue to-transparent opacity-20 transform rotate-6"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-6xl md:text-8xl text-white tracking-tight">
            FULL <span className="text-neon-blue">MENU</span>
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`font-display text-xl px-6 py-2 rounded-full border transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-neon-pink border-neon-pink text-white shadow-neon-pink'
                  : 'bg-transparent border-white/20 text-gray-400 hover:border-neon-blue hover:text-neon-blue'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="glass-panel p-6 rounded-xl flex gap-4 hover:bg-white/10 transition-colors group"
            >
              {item.image && (
                <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-navy-800">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-display text-2xl text-white group-hover:text-neon-blue transition-colors">
                    {item.name}
                  </h3>
                  <span className="font-display text-xl text-neon-pink ml-4 whitespace-nowrap">{item.price}</span>
                </div>
                <p className="font-sans text-sm text-gray-400 mt-2 leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-3 flex gap-2">
                  {item.isPopular && (
                    <span className="text-xs font-bold px-2 py-1 bg-neon-purple/20 text-neon-purple rounded uppercase border border-neon-purple/30">
                      Popular
                    </span>
                  )}
                  {item.isSpicy && (
                    <span className="text-xs font-bold px-2 py-1 bg-red-500/20 text-red-400 rounded uppercase border border-red-500/30">
                      Spicy
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;