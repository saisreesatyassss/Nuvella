
import React from 'react';
import { Star, Sparkles, Heart } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative overflow-hidden bg-[#FFF8EF] py-20 md:py-36">
      {/* Logo-inspired Background Decorations */}
      <div className="absolute top-20 left-[10%] opacity-20 animate-shooting">
         <div className="flex items-center gap-1">
            <div className="flex flex-col gap-0.5">
               <div className="w-12 h-1 bg-[#F48C8C] rounded-full"></div>
               <div className="w-8 h-1 bg-[#F48C8C] rounded-full ml-2"></div>
               <div className="w-4 h-1 bg-[#F48C8C] rounded-full ml-4"></div>
            </div>
            <Star size={24} fill="#E8B75C" className="text-[#E8B75C]" />
         </div>
      </div>

      <div className="absolute bottom-20 right-[15%] text-[#F6B1A8] opacity-30 animate-float">
        <Heart size={48} fill="currentColor" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border-2 border-[#B7C6B1]/30 text-[#F48C8C] font-bold text-xs mb-8 shadow-sm">
          <Sparkles size={14} className="text-[#E8B75C]" />
          Handmade with Heart & Soul
        </div>
        
        <h1 className="text-6xl md:text-[7rem] font-serif font-bold text-[#F48C8C] mb-4 tracking-tighter drop-shadow-sm">
          Nuvella
        </h1>
        
        <p className="text-xl md:text-3xl font-script text-[#B7C6B1] mb-12 transform -rotate-2">
          Tiny gifts, big smiles.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <button
            onClick={onCtaClick}
            className="w-full sm:w-auto px-12 py-5 bg-[#F48C8C] text-white rounded-full font-bold text-lg custom-shadow hover:bg-[#F7A1A1] transition-all transform hover:-translate-y-1 active:scale-95"
          >
            Shop Cute Gifts
          </button>
          <button
            onClick={() => window.open('https://www.instagram.com/nuvella.creations/', '_blank')}
            className="w-full sm:w-auto px-12 py-5 bg-transparent text-[#F48C8C] border-2 border-[#F48C8C] rounded-full font-bold text-lg hover:bg-[#F48C8C]/5 transition-all"
          >
            DM for Custom Orders
          </button>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 max-w-3xl mx-auto">
          {[
            { label: 'Chocolates', icon: '🍫', color: '#FAD1CF' },
            { label: 'Frames', icon: '🖼️', color: '#B7C6B1' },
            { label: 'Resin Art', icon: '✨', color: '#E8B75C' },
            { label: 'Hampers', icon: '🎁', color: '#9FD6C8' },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-3 group cursor-pointer">
              <div 
                className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white flex items-center justify-center text-3xl shadow-md border-2 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
                style={{ borderColor: `${item.color}44` }}
              >
                {item.icon}
              </div>
              <span className="text-[#B7C6B1] font-bold text-xs uppercase tracking-widest">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
