import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-navy-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          <div className="space-y-12">
            <div>
              <h2 className="font-display text-5xl md:text-6xl text-white mb-8">
                FIND <span className="text-neon-pink">US</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start group">
                  <MapPin className="text-neon-blue mt-1 mr-4 group-hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.8)] transition-all" size={28} />
                  <div>
                    <h3 className="font-display text-2xl text-white">Address</h3>
                    <p className="font-sans text-gray-400 text-lg">12750 SW 128th St,<br/>Miami, FL 33186</p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <Phone className="text-neon-pink mt-1 mr-4 group-hover:drop-shadow-[0_0_8px_rgba(255,45,149,0.8)] transition-all" size={28} />
                  <div>
                    <h3 className="font-display text-2xl text-white">Call Us</h3>
                    <p className="font-sans text-gray-400 text-lg">+1 305-522-5141</p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <Clock className="text-neon-purple mt-1 mr-4 group-hover:drop-shadow-[0_0_8px_rgba(123,45,255,0.8)] transition-all" size={28} />
                  <div>
                    <h3 className="font-display text-2xl text-white">Hours</h3>
                    <p className="font-sans text-gray-400 text-lg">Mon - Sun: 6:00 PM - Late Night</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[400px] md:h-full w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
            {/* Custom Google Maps Embed for exact address */}
             <iframe
              title="Myamibachi Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3596.538183204968!2d-80.4064167!3d25.6502500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9c19b0b0b0b0b%3A0x0!2zMTI3NTAgU1cgMTI4dGggU3QsIE1pYW1pLCBGTCAzMzE4Ng!5e0!3m2!1sen!2sus!4v1625680000000!5m2!1sen!2sus&maptype=roadmap&style=feature:all|element:geometry|color:0x242f3e&style=feature:all|element:labels.text.stroke|color:0x242f3e&style=feature:all|element:labels.text.fill|color:0x746855&style=feature:administrative.locality|element:labels.text.fill|color:0xd59563&style=feature:poi|element:labels.text.fill|color:0xd59563&style=feature:poi.park|element:geometry|color:0x263c3f&style=feature:poi.park|element:labels.text.fill|color:0x6b9a76&style=feature:road|element:geometry|color:0x38414e&style=feature:road|element:geometry.stroke|color:0x212a37&style=feature:road.highway|element:geometry|color:0x746855&style=feature:road.highway|element:geometry.stroke|color:0x1f2835&style=feature:road.highway|element:labels.text.fill|color:0xf3d19c&style=feature:transit|element:geometry|color:0x2f3948&style=feature:transit.station|element:labels.text.fill|color:0xd59563&style=feature:water|element:geometry|color:0x17263c&style=feature:water|element:labels.text.fill|color:0x515c6d&style=feature:water|element:labels.text.stroke|color:0x17263c"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(80%)' }}
              allowFullScreen={true}
              loading="lazy"
            ></iframe>
            {/* Overlay to tint map blue/navy */}
            <div className="absolute inset-0 bg-navy-900/40 pointer-events-none mix-blend-overlay"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;