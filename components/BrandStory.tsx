
import React from 'react';
import { Heart, Sparkles, Coffee } from 'lucide-react';

const BrandStory: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-[4rem] overflow-hidden border-8 border-[#FFF8EF] shadow-2xl rotate-2">
              <img 
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800" 
                alt="Maker at work" 
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            {/* Logo Style Floating Elements */}
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#FAD1CF]/40 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#9FD6C8]/30 rounded-full blur-3xl"></div>
          </div>

          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF8EF] text-[#F48C8C] font-bold text-xs mb-8 border border-[#F48C8C]/20 uppercase tracking-widest">
              <Heart size={14} fill="#F48C8C" /> Our Heart Story
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-gray-800 mb-8 leading-tight">
              Crafted in small batches, <br/> 
              <span className="text-[#F48C8C] italic">delivered with love.</span>
            </h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-light">
              <p>
                Nuvella started with a simple belief: that the best gifts aren't just objects, they're memories wrapped in ribbon. Every resin frame and chocolate truffle is handmade in our small studio with meticulous attention to detail.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#9FD6C8]/20 rounded-2xl flex items-center justify-center text-[#2D5A4F]">
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Authentic Craft</h4>
                    <p className="text-sm">Real flowers, premium chocolate, zero compromises.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#FAD1CF]/30 rounded-2xl flex items-center justify-center text-[#F48C8C]">
                    <Coffee size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Small Batches</h4>
                    <p className="text-sm">We take our time to ensure every piece is perfect.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
