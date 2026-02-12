import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const handleScrollToMenu = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-900">
      {/* Background Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-purple/30 rounded-full blur-[128px] animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[128px] animate-pulse delay-700"></div>
      
      {/* Smoke/Texture Effect (CSS + SVG) - Replaced palm trees with abstract smoke */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://images.unsplash.com/photo-1536412597336-d44a23f11902?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-32">
        <h1 className="font-display text-7xl md:text-9xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white via-neon-pink to-neon-purple drop-shadow-[0_0_15px_rgba(255,45,149,0.5)]">
          HIBACHI HEAT
          <br />
          <span className="text-stroke-neon">MIAMI NIGHTS</span>
        </h1>

        <p className="font-sans text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed text-shadow-sm">
          Fresh hibachi grilled Asian fusion served late. 
          Experience the neon-lit flavors of our signature burritos and bowls.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a
            href="#menu"
            onClick={handleScrollToMenu}
            className="font-display text-2xl px-10 py-3 bg-neon-pink text-white rounded-sm skew-x-[-10deg] hover:skew-x-0 transition-transform duration-300 shadow-[0_0_20px_rgba(255,45,149,0.6)] hover:shadow-[0_0_40px_rgba(255,45,149,0.8)]"
          >
            <span className="block skew-x-[10deg] hover:skew-x-0">VIEW MENU</span>
          </a>
          <a
            href="https://www.ubereats.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-2xl px-10 py-3 border-2 border-neon-blue text-neon-blue rounded-sm skew-x-[-10deg] hover:skew-x-0 hover:bg-neon-blue hover:text-navy-900 transition-all duration-300 shadow-[0_0_15px_rgba(0,229,255,0.4)]"
          >
             <span className="block skew-x-[10deg] hover:skew-x-0">ORDER DELIVERY</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-neon-purple w-8 h-8" />
      </div>
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)] pointer-events-none"></div>
    </section>
  );
};

export default Hero;