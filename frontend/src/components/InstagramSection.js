import React from 'react';
import { Instagram } from 'lucide-react';

const InstagramSection = () => {
  const images = [
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&h=400&fit=crop'
  ];

  return (
    <section className="py-10 md:py-16 lg:py-20 bg-white" data-testid="instagram-section">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-2 mb-3 md:mb-4">
            <div className="w-6 md:w-8 h-0.5 bg-[#f5a623]"></div>
            <span className="text-[#1a4d2e] font-medium text-xs md:text-sm tracking-wide">Follow Us</span>
            <div className="w-6 md:w-8 h-0.5 bg-[#f5a623]"></div>
          </div>
          <h2 className="font-['Manrope'] text-2xl sm:text-3xl md:text-4xl font-bold text-[#2d2d2d]">
            Follow Us On <span className="text-[#1a4d2e]">Instagram</span>
          </h2>
        </div>
        
        {/* Instagram Grid */}
        <div className="grid grid-cols-3 md:grid-cols-5 gap-2 md:gap-3 lg:gap-4">
          {images.map((image, index) => (
            <a 
              key={index}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square overflow-hidden rounded-lg md:rounded-xl group"
              data-testid={`instagram-image-${index}`}
            >
              <img 
                src={image} 
                alt={`Instagram ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                index === 2 
                  ? 'bg-[#1a4d2e]/60' 
                  : 'bg-[#1a4d2e]/0 group-hover:bg-[#1a4d2e]/60'
              }`}>
                <Instagram 
                  className={`text-white transition-all duration-300 w-6 h-6 md:w-8 md:h-8 ${
                    index === 2 
                      ? 'opacity-100 scale-100' 
                      : 'opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100'
                  }`} 
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
