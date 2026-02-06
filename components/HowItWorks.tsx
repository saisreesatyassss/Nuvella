
import React from 'react';
import { ShoppingBag, Instagram, Truck } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      title: 'Order',
      desc: 'Browse our cute collections and pick your favorite gift.',
      icon: <ShoppingBag size={32} />,
      color: '#F48C8C'
    },
    {
      title: 'DM on Instagram',
      desc: 'Send us a DM @nuvella.creations to customize your order.',
      icon: <Instagram size={32} />,
      color: '#E8B75C'
    },
    {
      title: 'Delivered',
      desc: 'We handcraft your gift and ship it with love to your doorstep.',
      icon: <Truck size={32} />,
      color: '#9FD6C8'
    }
  ];

  return (
    <section className="bg-[#FFF8EF] py-20 px-4 border-y border-[#B7C6B1]/10">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-serif font-bold text-center text-[#F48C8C] mb-16">Simple Joy, 3 Steps Away</h2>
        
        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 border-t-2 border-dashed border-[#B7C6B1]/30 -translate-y-1/2"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div 
                  className="w-20 h-20 rounded-full bg-white border-2 border-dashed flex items-center justify-center mb-6 shadow-sm transition-transform hover:rotate-12"
                  style={{ borderColor: step.color, color: step.color }}
                >
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
