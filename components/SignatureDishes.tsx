import React from 'react';
import { MENU_ITEMS } from '../data/menuData';

const SignatureDishes: React.FC = () => {
  // Only show popular items that have images
  const popularItems = MENU_ITEMS.filter(item => item.isPopular && item.image);

  return (
    <section id="signatures" className="py-24 bg-navy-800 relative">
       {/* Background accent */}
       <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-neon-blue/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-7xl text-white mb-2">
            SIGNATURE <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-purple-500">DROPS</span>
          </h2>
          <p className="font-sans text-gray-400 text-lg uppercase tracking-widest">Miami Favorites</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularItems.map((item) => (
            <div 
              key={item.id} 
              className="group relative bg-navy-900 rounded-xl overflow-hidden border border-white/5 hover:border-neon-pink/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,45,149,0.15)]"
            >
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter brightness-90 contrast-125"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent opacity-80"></div>
                
                {/* Neon Rim Effect Overlay */}
                <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(11,15,42,0.8)] pointer-events-none"></div>
              </div>

              <div className="absolute bottom-0 left-0 w-full p-6">
                <div className="flex justify-between items-end mb-2">
                  <h3 className="font-display text-3xl text-white group-hover:text-neon-pink transition-colors">{item.name}</h3>
                  <span className="font-display text-2xl text-neon-blue">{item.price}</span>
                </div>
                <p className="font-sans text-sm text-gray-400 line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {item.description}
                </p>
                <div className="h-1 w-0 bg-neon-pink group-hover:w-full transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureDishes;