
import React from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import { Heart, Timer, Sparkle } from 'lucide-react';

const ValentineSpecial: React.FC = () => {
  const valentineProducts = PRODUCTS.filter(p => p.category === 'valentine');

  return (
    <div className="bg-[#FFF8EF] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative text-center mb-16 p-12 rounded-[3rem] bg-gradient-to-br from-[#FAD1CF]/30 to-white border-2 border-dashed border-[#F48C8C]/30">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#F48C8C] shadow-sm border border-[#F48C8C]/20">
            <Heart fill="#F48C8C" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#F48C8C] mb-4">
            Valentine’s Specials by Nuvella
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8 font-light italic">
            "Celebrate your love with gifts that whisper what words can't say."
          </p>

          <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-[#E8B75C]/10 border border-[#E8B75C]/20 text-[#E8B75C] font-semibold animate-pulse">
            <Timer size={20} />
            Pre-book now for priority delivery
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {valentineProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-block p-1 bg-white rounded-full shadow-sm border border-[#9FD6C8]/30">
            <button 
              onClick={() => window.open('https://wa.me/919999999999?text=I want to see all Valentine combos!', '_blank')}
              className="px-12 py-4 bg-[#F48C8C] text-white rounded-full font-bold text-xl hover:bg-[#F7A1A1] transition-all flex items-center gap-3"
            >
              <Sparkle size={20} />
              View All Valentine Combos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ValentineSpecial;
