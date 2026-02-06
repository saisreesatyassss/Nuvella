
import React from 'react';
import { Menu, Heart, ShoppingBag, X, Instagram } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const NavLink = ({ page, label }: { page: Page; label: string }) => (
    <button
      onClick={() => {
        setPage(page);
        setIsOpen(false);
      }}
      className={`text-lg font-medium transition-colors duration-200 ${
        currentPage === page ? `text-[#F48C8C]` : 'text-gray-600 hover:text-[#F48C8C]'
      }`}
    >
      {label}
    </button>
  );

  return (
    <nav className="sticky top-0 z-50 bg-[#FFF8EF]/95 backdrop-blur-md border-b border-[#B7C6B1]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex-shrink-0 flex items-center gap-3 cursor-pointer group" 
            onClick={() => setPage(Page.Home)}
          >
            <div className="logo-ring transition-transform group-hover:scale-105">
              <div className="logo-inner w-12 h-12 bg-white flex items-center justify-center overflow-hidden">
                <span className="font-script text-2xl text-[#F48C8C] -rotate-6">N</span>
              </div>
            </div>
            <div className="flex flex-col">
               <span className="text-2xl font-serif font-bold tracking-tight text-[#F48C8C] leading-none">Nuvella</span>
               <span className="text-[10px] uppercase tracking-widest text-[#B7C6B1] font-bold">Creations</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink page={Page.Home} label="Home" />
            <NavLink page={Page.Products} label="Shop Gifts" />
            <NavLink page={Page.Valentine} label="Valentine's" />
            <div className="flex items-center gap-4 pl-4 border-l border-[#B7C6B1]/40">
              <a 
                href="https://www.instagram.com/nuvella.creations/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-[#F48C8C] transition-all hover:scale-110"
              >
                <Instagram size={22} />
              </a>
              <button className="text-gray-600 hover:text-[#F48C8C] transition-all relative">
                <ShoppingBag size={22} />
                <span className="absolute -top-1 -right-1 bg-[#F48C8C] text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-[#F48C8C] transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#FFF8EF] border-b border-[#B7C6B1]/20 pb-8 pt-4 px-4 space-y-6 flex flex-col items-center">
          <NavLink page={Page.Home} label="Home" />
          <NavLink page={Page.Products} label="Shop Gifts" />
          <NavLink page={Page.Valentine} label="Valentine's Special" />
          <div className="pt-6 border-t border-[#B7C6B1]/20 w-full flex justify-center gap-8">
            <a href="https://www.instagram.com/nuvella.creations/" target="_blank" rel="noopener noreferrer">
                <Instagram size={26} className="text-[#F48C8C]" />
            </a>
            <ShoppingBag size={26} className="text-[#F48C8C]" />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
