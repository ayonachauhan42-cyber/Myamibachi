import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SignatureDishes from './components/SignatureDishes';
import MenuSection from './components/Menu';
import EnergySection from './components/EnergySection';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-navy-900 min-h-screen text-white selection:bg-neon-pink selection:text-white flex flex-col relative">
      {/* Watermark Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden flex items-center justify-center opacity-10">
        <div className="flex flex-wrap justify-center content-center w-[200vw] h-[200vh] transform -rotate-12 select-none">
            {Array.from({ length: 40 }).map((_, i) => (
                <span key={i} className="text-6xl font-black text-gray-400 m-12 whitespace-nowrap">
                    DEMO DEMO DEMO
                </span>
            ))}
        </div>
      </div>

      <Navbar />
      <main className="flex-grow relative z-0">
        <Hero />
        <About />
        <SignatureDishes />
        <MenuSection />
        <EnergySection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;