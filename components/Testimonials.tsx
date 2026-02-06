
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-[#F48C8C] mb-4">What Our Fam Says</h2>
          <div className="w-24 h-1 bg-[#FAD1CF] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-[#FFF8EF] p-8 rounded-[2rem] border border-[#B7C6B1]/20 relative group hover:-translate-y-2 transition-transform duration-300">
              <Quote className="absolute top-6 right-8 text-[#FAD1CF]/40" size={48} />
              
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < t.rating ? '#E8B75C' : 'none'}
                    className={i < t.rating ? 'text-[#E8B75C]' : 'text-gray-300'}
                  />
                ))}
              </div>

              <p className="text-gray-600 italic mb-8 relative z-10 font-medium">"{t.text}"</p>

              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full border-2 border-white shadow-sm"
                />
                <span className="font-bold text-[#F48C8C]">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
