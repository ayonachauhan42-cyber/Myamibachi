import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="font-display text-2xl text-white mb-2">MYAMIBACHI</p>
        <p className="text-gray-500 font-sans text-sm">
          &copy; {new Date().getFullYear()} Myamibachi. All rights reserved.
        </p>
        <p className="text-gray-600 font-sans text-xs mt-2">
          Designed for Miami Nightlife.
        </p>
      </div>
    </footer>
  );
};

export default Footer;