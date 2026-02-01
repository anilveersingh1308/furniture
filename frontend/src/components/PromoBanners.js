import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

const PromoBanners = () => {
  return (
    <section className="py-10 md:py-16 bg-[#f5f5f5]" data-testid="promo-banners-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Gaming Chairs Banner */}
          <div className="bg-white rounded-xl md:rounded-2xl p-5 md:p-8 lg:p-10 relative overflow-hidden min-h-[220px] md:min-h-[280px] lg:min-h-[300px] group shadow-sm hover:shadow-lg transition-shadow" data-testid="promo-gaming-chairs">
            <div className="relative z-10 max-w-[65%] md:max-w-[60%]">
              <span className="text-[#666666] text-xs md:text-sm">Flat 20% Discount</span>
              <h3 className="font-['Manrope'] text-xl sm:text-2xl md:text-3xl font-bold text-[#2d2d2d] mt-1 md:mt-2">
                Latest Gaming Chairs
              </h3>
              <p className="text-[#666666] text-xs md:text-sm mt-2 md:mt-3 line-clamp-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
              </p>
              <Button 
                className="mt-4 md:mt-6 bg-[#1a4d2e] hover:bg-[#143d24] text-white rounded-full px-4 md:px-6 py-3 md:py-5 text-xs md:text-sm font-medium inline-flex items-center gap-1.5 md:gap-2 shadow-md hover:shadow-lg transition-all"
                data-testid="promo-gaming-btn"
              >
                Shop Now
                <ArrowRight size={14} className="md:w-4 md:h-4" />
              </Button>
            </div>
            <div className="absolute bottom-0 right-0 w-[45%] md:w-1/2 h-full">
              <img 
                src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop"
                alt="Gaming Chair"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Wood Chair Banner */}
          <div className="bg-[#f5a623] rounded-xl md:rounded-2xl p-5 md:p-8 lg:p-10 relative overflow-hidden min-h-[220px] md:min-h-[280px] lg:min-h-[300px] group shadow-sm hover:shadow-lg transition-shadow" data-testid="promo-wood-chairs">
            <div className="relative z-10 max-w-[65%] md:max-w-[60%]">
              <span className="text-white/80 text-xs md:text-sm">Flat 15% Discount</span>
              <h3 className="font-['Manrope'] text-xl sm:text-2xl md:text-3xl font-bold text-white mt-1 md:mt-2">
                Wood Chair Collection
              </h3>
              <p className="text-white/80 text-xs md:text-sm mt-2 md:mt-3 line-clamp-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
              </p>
              <Button 
                className="mt-4 md:mt-6 bg-[#1a4d2e] hover:bg-[#143d24] text-white rounded-full px-4 md:px-6 py-3 md:py-5 text-xs md:text-sm font-medium inline-flex items-center gap-1.5 md:gap-2 shadow-md hover:shadow-lg transition-all"
                data-testid="promo-wood-btn"
              >
                Shop Now
                <ArrowRight size={14} className="md:w-4 md:h-4" />
              </Button>
            </div>
            <div className="absolute bottom-0 right-0 w-[45%] md:w-1/2 h-full">
              <img 
                src="https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=400&fit=crop"
                alt="Wood Chair"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanners;
