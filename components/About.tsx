import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-navy-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-panel p-8 md:p-16 rounded-2xl border-l-4 border-neon-pink shadow-neon-pink/20">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 space-y-6">
              <h2 className="font-display text-5xl md:text-6xl text-white">
                FUEL YOUR <span className="text-neon-blue">NIGHT</span>
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-neon-pink to-transparent"></div>
              <p className="font-sans text-lg text-gray-300 leading-relaxed">
                Myamibachi brings the heat of hibachi to the heart of Miami nights. We aren't your typical sit-down hibachi spot. We are a fast-paced, high-energy kitchen serving up bold Asian fusion flavors until late.
              </p>
              <p className="font-sans text-lg text-gray-300 leading-relaxed">
                Whether you're craving our viral <span className="text-neon-pink font-bold">Hibachi Burrito</span> after a night out or a premium <span className="text-neon-blue font-bold">Filet Mignon Bowl</span> for dinner, we deliver the quality of a steakhouse with the speed of the city.
              </p>
            </div>
            <div className="w-full md:w-1/2 relative">
               <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden border border-white/10 shadow-2xl relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80" 
                    alt="Hibachi Dish" 
                    className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <p className="font-display text-2xl text-white">FRESH • FAST • FIRE</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;