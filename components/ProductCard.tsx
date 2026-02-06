
import React, { useState, useRef } from 'react';
import { Product } from '../types';
import { Heart, Star, Instagram, ChevronLeft, ChevronRight, Sparkle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [zoomStyle, setZoomStyle] = useState({});
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const handleInstagramOrder = () => {
    window.open(`https://www.instagram.com/nuvella.creations/`, '_blank');
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(1.8)'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ transform: 'scale(1)', transformOrigin: 'center' });
  };

  return (
    <div className="group bg-white rounded-[3rem] overflow-hidden border border-[#B7C6B1]/30 custom-shadow transition-all duration-500 hover:border-[#F48C8C]/50 hover:-translate-y-3">
      {/* Image Carousel & Zoom Section */}
      <div 
        ref={imageContainerRef}
        className="relative aspect-[4/5] overflow-hidden bg-[#FAD1CF]/5 cursor-zoom-in"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <img
          src={product.images[currentImageIndex]}
          alt={`${product.name} - view ${currentImageIndex + 1}`}
          style={zoomStyle}
          className="w-full h-full object-cover transition-transform duration-200 ease-out"
        />
        
        {/* Carousel Navigation Arrows */}
        {product.images.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-[#F48C8C] shadow-md transition-all hover:scale-110 active:scale-95 z-20 opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-[#F48C8C] shadow-md transition-all hover:scale-110 active:scale-95 z-20 opacity-0 group-hover:opacity-100"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Carousel Indicators */}
        {product.images.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {product.images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(idx); }}
                className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIndex ? 'bg-[#F48C8C] w-6' : 'bg-[#F48C8C]/30'}`}
              />
            ))}
          </div>
        )}

        {/* Handmade Seal Animation */}
        <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
           <div className="relative w-16 h-16 animate-spin-slow">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path id="circlePath" fill="none" d="M 10, 50 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" />
                <text className="text-[10px] uppercase font-bold fill-[#F48C8C] tracking-widest">
                  <textPath href="#circlePath">Handmade with Heart • Nuvella •</textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                 <Heart size={14} fill="#F48C8C" className="text-[#F48C8C]" />
              </div>
           </div>
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center text-[#F6B1A8] transition-all hover:scale-110 active:scale-90 z-30"
        >
          <Heart size={24} fill={isFavorite ? '#F6B1A8' : 'none'} className={isFavorite ? 'animate-pulse' : ''} />
        </button>

        {/* Status Badges */}
        <div className="absolute top-6 left-6 flex flex-col gap-3 z-30">
          {product.isFeatured && (
            <div className="px-5 py-2 rounded-full bg-[#E8B75C] text-white text-[10px] font-black flex items-center gap-2 shadow-xl tracking-widest uppercase">
              <Star size={12} fill="white" />
              Bestseller
            </div>
          )}
          <div className="px-5 py-2 rounded-full bg-white/90 backdrop-blur-md text-[#B7C6B1] text-[10px] font-black flex items-center gap-2 shadow-lg tracking-widest uppercase border border-[#B7C6B1]/20">
            <Sparkle size={12} className="text-[#E8B75C]" />
            Limited
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <div className="flex flex-col">
            <h3 className="text-2xl font-serif font-bold text-gray-800 leading-tight group-hover:text-[#F48C8C] transition-colors mb-1">
              {product.name}
            </h3>
            <span className="text-[10px] uppercase tracking-widest text-[#B7C6B1] font-bold">Premium Edition</span>
          </div>
          <span className="text-2xl font-bold text-[#E8B75C] whitespace-nowrap ml-4">₹{product.price}</span>
        </div>
        
        <p className="text-gray-500 text-sm mb-10 line-clamp-2 italic font-light leading-relaxed">
          {product.description}
        </p>
        
        <button
          onClick={handleInstagramOrder}
          className="w-full py-5 bg-[#F48C8C] text-white rounded-[2rem] font-bold flex items-center justify-center gap-3 hover:bg-[#F7A1A1] transition-all transform active:scale-95 shadow-xl hover:shadow-2xl hover:-translate-y-1"
        >
          <Instagram size={20} />
          Order via Instagram DM
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
