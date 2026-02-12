import React from 'react';

const EnergySection: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax-like fixed attachment */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519690889869-e705e59f72e1?auto=format&fit=crop&w=2000&q=80')] bg-fixed bg-cover bg-center"></div>
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-navy-900/80"></div>
      
      {/* Gradient Overlay for color */}
      <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/40 to-neon-blue/40 mix-blend-overlay"></div>

      <div className="relative z-10 text-center px-4">
        <h2 className="font-display text-6xl md:text-9xl font-bold text-white mb-6 drop-shadow-[0_0_25px_rgba(0,0,0,1)]">
          MIAMI RUNS ON <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-yellow-400">HIBACHI</span>
        </h2>
        <p className="font-display text-2xl md:text-4xl text-gray-200 tracking-widest uppercase mb-10 text-shadow-lg">
          Late Nights • Good Vibes • Great Food
        </p>
        <div 
          className="inline-block font-display text-2xl px-12 py-4 bg-transparent border-2 border-white text-white rounded-sm cursor-default"
        >
          TURN UP THE FLAVOR
        </div>
      </div>
    </section>
  );
};

export default EnergySection;