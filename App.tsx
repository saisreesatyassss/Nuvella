
import React, { useState } from 'react';
import { Page } from './types';
import { PRODUCTS } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ValentineSpecial from './components/ValentineSpecial';
import BrandStory from './components/BrandStory';
import { Sparkles, Heart, Star, Gift, Instagram, Smile } from 'lucide-react';

const FloatingDecor: React.FC = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    {/* Shooting Star Trails from Logo */}
    <div className="absolute top-[10%] left-[5%] opacity-20 animate-shooting">
       <div className="flex items-center gap-1">
          <div className="flex flex-col gap-1.5">
             <div className="w-20 h-1.5 bg-[#F48C8C] rounded-full"></div>
             <div className="w-14 h-1.5 bg-[#F48C8C] rounded-full ml-3"></div>
             <div className="w-8 h-1.5 bg-[#F48C8C] rounded-full ml-6"></div>
          </div>
          <Star size={32} fill="#E8B75C" className="text-[#E8B75C]" />
       </div>
    </div>

    {/* Brand Floating Elements */}
    <div className="absolute top-[35%] right-[8%] text-[#E8B75C] opacity-40 animate-float delay-1">
      <Star size={24} fill="currentColor" />
    </div>
    <div className="absolute top-[75%] left-[5%] text-[#9FD6C8] opacity-30 animate-float">
      <div className="w-4 h-4 rounded-full bg-current"></div>
    </div>
    <div className="absolute bottom-[15%] right-[12%] text-[#FAD1CF] opacity-50 animate-float delay-2">
      <Heart size={32} fill="currentColor" />
    </div>

    {/* Tiny Decorative Dots */}
    <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-[#E8B75C] opacity-30"></div>
    <div className="absolute top-2/3 right-1/3 w-3 h-3 rounded-full bg-[#9FD6C8] opacity-20"></div>
    <div className="absolute bottom-1/4 left-1/2 w-2 h-2 rounded-full bg-[#F48C8C] opacity-15"></div>
  </div>
);

const App: React.FC = () => {
  const [page, setPage] = useState<Page>(Page.Home);

  const featuredProducts = PRODUCTS.filter(p => p.isFeatured);

  const renderPage = () => {
    switch (page) {
      case Page.Home:
        return (
          <div className="relative z-10">
            <Hero onCtaClick={() => setPage(Page.Products)} />
            
            {/* Featured Section */}
            <section className="max-w-7xl mx-auto px-4 py-24 md:py-32">
              <div className="text-center mb-20">
                <div className="logo-ring inline-block mb-8 mx-auto p-2">
                    <div className="logo-inner w-20 h-20 bg-white flex items-center justify-center text-[#F48C8C] shadow-inner">
                        <Gift size={36} />
                    </div>
                </div>
                <h2 className="text-5xl md:text-7xl font-serif font-bold text-gray-800 mb-6 tracking-tight">Handcrafted <span className="text-[#F48C8C]">Joy</span></h2>
                <p className="text-[#B7C6B1] font-bold uppercase tracking-[0.4em] text-xs">A collection curated for your favorites</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
                {featuredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              <div className="mt-24 text-center">
                <button 
                  onClick={() => setPage(Page.Products)}
                  className="group px-14 py-6 bg-white border-2 border-[#F48C8C] text-[#F48C8C] rounded-full font-bold text-lg hover:bg-[#F48C8C] hover:text-white transition-all transform active:scale-95 shadow-xl flex items-center gap-3 mx-auto"
                >
                  Explore The Collection
                  <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
                </button>
              </div>
            </section>

            <BrandStory />

            <HowItWorks />
            
            {/* Custom Gift CTA */}
            <section className="py-32 bg-[#FFF8EF] relative overflow-hidden">
               <div className="max-w-7xl mx-auto px-4 relative z-10">
                  <div className="bg-white rounded-[5rem] p-12 md:p-24 flex flex-col md:flex-row items-center justify-between gap-20 border-2 border-[#FAD1CF]/40 shadow-2xl relative">
                    {/* Decorative Corner */}
                    <div className="absolute top-0 right-0 p-8 text-[#E8B75C] opacity-20">
                       <Star size={100} fill="currentColor" />
                    </div>

                    <div className="md:w-1/2 text-center md:text-left relative z-10">
                      <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[#E8B75C]/10 text-[#E8B75C] font-bold text-xs mb-10 uppercase tracking-[0.4em] border border-[#E8B75C]/20">
                        Made For You ✨
                      </div>
                      <h2 className="text-5xl md:text-8xl font-serif font-bold text-gray-800 mb-10 leading-[0.9]">
                        Bespoke <br/> <span className="text-[#F48C8C]">Artistry.</span>
                      </h2>
                      <p className="text-gray-500 mb-12 text-xl leading-relaxed font-light italic max-w-md">
                        Have a specific color or theme in mind? DM us on Instagram to create a custom resin hamper that’s as unique as you are.
                      </p>
                      <button 
                        onClick={() => window.open('https://www.instagram.com/nuvella.creations/', '_blank')}
                        className="px-16 py-7 bg-[#F48C8C] text-white rounded-full font-bold shadow-2xl hover:bg-[#F7A1A1] transition-all transform hover:-translate-y-2 active:scale-95 flex items-center justify-center gap-4 mx-auto md:mx-0 text-xl"
                      >
                        <Instagram size={28} />
                        DM @nuvella.creations
                      </button>
                    </div>
                    <div className="md:w-1/2 relative group">
                      <div className="w-full aspect-square rounded-[4.5rem] overflow-hidden shadow-2xl transition-transform duration-700 group-hover:rotate-3 border-[15px] border-[#FFF8EF] ring-2 ring-[#B7C6B1]/20">
                        <img 
                          src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800" 
                          alt="Nuvella Premium Hampers" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Interactive Badge */}
                      <div className="absolute -bottom-12 -right-6 md:-right-12 bg-white p-8 rounded-[3rem] shadow-2xl border-4 border-[#FAD1CF] flex flex-col items-center gap-2 transition-transform group-hover:scale-110">
                        <div className="w-16 h-16 bg-[#F48C8C] rounded-full flex items-center justify-center text-white shadow-lg">
                          <Heart size={32} fill="white" />
                        </div>
                        <span className="font-black text-[#B7C6B1] text-xs tracking-[0.2em] uppercase">Love Only</span>
                      </div>
                    </div>
                  </div>
               </div>
            </section>

            <Testimonials />
          </div>
        );
      
      case Page.Products:
        return (
          <div className="max-w-7xl mx-auto px-4 py-32 relative z-10">
            <div className="text-center mb-28">
               <p className="font-script text-[#B7C6B1] text-3xl mb-4">Magic in every detail</p>
              <h1 className="text-6xl md:text-8xl font-serif font-bold text-[#F48C8C] mb-8 tracking-tighter">
                The Treasure Box
              </h1>
              <div className="flex items-center justify-center gap-4">
                 <div className="w-16 h-1 bg-[#E8B75C] rounded-full opacity-30"></div>
                 <Star size={24} fill="#E8B75C" className="text-[#E8B75C] animate-pulse" />
                 <div className="w-16 h-1 bg-[#E8B75C] rounded-full opacity-30"></div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14 lg:gap-20">
              {PRODUCTS.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        );

      case Page.Valentine:
        return <ValentineSpecial />;
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <FloatingDecor />
      
      {/* Brand Announcement Banner - HIDDEN ON MOBILE */}
      <div className="hidden md:block relative z-[60] bg-[#B7C6B1] text-white py-2.5 text-center md:text-xs font-black uppercase tracking-[0.4em] shadow-lg">
        <div className="inline-block animate-marquee">
          Follow @nuvella.creations for Daily Surprise Drops ✨ New Resin Collection coming soon ✨ Free Gift Note with every order ✨ Handcrafted with Love in Small Batches ✨
        </div>
      </div>

      <Navbar currentPage={page} setPage={setPage} />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer />

      {/* Daily Joy Retention Widget */}
      <div className="fixed bottom-32 right-8 z-[90] hidden md:block">
         <div className="bg-white p-5 rounded-[2rem] shadow-2xl border border-[#FAD1CF]/30 max-w-[200px] transform hover:scale-105 transition-transform cursor-help">
            <div className="flex items-center gap-2 mb-2 text-[#F48C8C]">
               <Smile size={18} />
               <span className="font-bold text-xs uppercase tracking-widest">Daily Joy</span>
            </div>
            <p className="text-[10px] text-gray-500 italic">"The best gift is the one that tells a story." — DM us to start yours!</p>
         </div>
      </div>

      {/* Primary Instagram FAB */}
      <button 
        onClick={() => window.open('https://www.instagram.com/nuvella.creations/', '_blank')}
        className="fixed bottom-8 right-8 z-[100] bg-white text-[#F48C8C] p-6 rounded-full shadow-[0_20px_60px_-15px_rgba(244,140,140,0.5)] hover:scale-110 active:scale-95 transition-all flex items-center gap-4 group border-4 border-[#F48C8C]/20"
      >
        <div className="max-w-0 group-hover:max-w-[240px] overflow-hidden transition-all duration-700 whitespace-nowrap font-bold text-base tracking-tight pr-0 group-hover:pr-2">
          Say Hello on Instagram 🌸
        </div>
        <Instagram size={32} />
      </button>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 45s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
