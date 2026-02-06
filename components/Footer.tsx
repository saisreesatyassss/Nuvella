
import React from 'react';
import { Instagram, Send, Heart, Star } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-[#B7C6B1]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-4 mb-8">
               <div className="logo-ring">
                  <div className="logo-inner w-10 h-10 bg-white flex items-center justify-center">
                    <span className="font-script text-xl text-[#F48C8C]">N</span>
                  </div>
               </div>
               <div className="flex flex-col">
                  <span className="text-2xl font-serif font-bold text-[#F48C8C]">Nuvella</span>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#B7C6B1] font-black">Handcrafted Joy</span>
               </div>
            </div>
            <p className="text-gray-500 mb-8 max-w-sm italic leading-relaxed">
              Based in India, Nuvella Creations is dedicated to making your gifting moments magical with bespoke resin art and premium chocolate hampers.
            </p>
            <div className="flex gap-5">
              <a 
                href="https://www.instagram.com/nuvella.creations/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-[#FFF8EF] border-2 border-[#F48C8C]/20 flex items-center justify-center text-[#F48C8C] hover:bg-[#F48C8C] hover:text-white transition-all shadow-sm"
              >
                <Instagram size={24} />
              </a>
              <a 
                href="https://wa.me/919999999999" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-[#FFF8EF] border-2 border-[#B7C6B1]/20 flex items-center justify-center text-[#B7C6B1] hover:bg-[#B7C6B1] hover:text-white transition-all shadow-sm"
              >
                <Send size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-8 uppercase tracking-widest text-xs">The Collection</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><button className="hover:text-[#F48C8C] transition-colors flex items-center gap-2"> <Star size={10} fill="#E8B75C" className="text-[#E8B75C]" /> Resin Keychains</button></li>
              <li><button className="hover:text-[#F48C8C] transition-colors flex items-center gap-2"> <Star size={10} fill="#E8B75C" className="text-[#E8B75C]" /> Photo Frames</button></li>
              <li><button className="hover:text-[#F48C8C] transition-colors flex items-center gap-2"> <Star size={10} fill="#E8B75C" className="text-[#E8B75C]" /> Anniversary Hampers</button></li>
              <li><button className="hover:text-[#F48C8C] transition-colors flex items-center gap-2"> <Star size={10} fill="#E8B75C" className="text-[#E8B75C]" /> Love Notes</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-800 mb-8 uppercase tracking-widest text-xs">Get In Touch</h4>
            <div className="bg-[#FFF8EF] p-5 rounded-2xl border border-[#F48C8C]/10">
               <p className="text-xs text-gray-400 mb-4 italic">Direct message us for faster replies and custom quotes:</p>
               <a 
                href="https://www.instagram.com/nuvella.creations/" 
                className="inline-flex items-center gap-2 text-[#F48C8C] font-bold hover:underline"
               >
                 @nuvella.creations <Instagram size={14} />
               </a>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-[#B7C6B1]/10 text-center text-gray-400 text-[10px] uppercase tracking-widest">
          <p className="flex items-center justify-center gap-1.5 font-bold">
            Created with <Heart size={14} fill="#F48C8C" className="text-[#F48C8C]" /> for your big smiles
          </p>
          <p className="mt-3">© 2024 Nuvella Creations India. Handmade in Small Batches.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
