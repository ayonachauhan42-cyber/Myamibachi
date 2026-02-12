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
    <div className="bg-navy-900 min-h-screen text-white selection:bg-neon-pink selection:text-white flex flex-col">
      <Navbar />
      <main className="flex-grow">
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