import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

const PromoBanners = () => {
  return (
    <section className="py-16 bg-[#f5f5f5]" data-testid="promo-banners-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gaming Chairs Banner */}
          <div className="bg-white rounded-2xl p-8 md:p-10 relative overflow-hidden min-h-[300px] group" data-testid="promo-gaming-chairs">
            <div className="relative z-10 max-w-[60%]">
              <span className="text-[#666666] text-sm">Flat 20% Discount</span>
              <h3 className="font-['Manrope'] text-2xl md:text-3xl font-bold text-[#2d2d2d] mt-2">
                Latest Gaming Chairs
              </h3>
              <p className="text-[#666666] text-sm mt-3">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
              </p>
              <Button 
                className="mt-6 bg-[#1a4d2e] hover:bg-[#143d24] text-white rounded-full px-6 py-5 text-sm font-medium inline-flex items-center gap-2"
                data-testid="promo-gaming-btn"
              >
                Shop Now
                <ArrowRight size={16} />
              </Button>
            </div>
            <div className="absolute bottom-0 right-0 w-1/2 h-full">
              <img 
                src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop"
                alt="Gaming Chair"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Wood Chair Banner */}
          <div className="bg-[#f5a623] rounded-2xl p-8 md:p-10 relative overflow-hidden min-h-[300px] group" data-testid="promo-wood-chairs">
            <div className="relative z-10 max-w-[60%]">
              <span className="text-white/80 text-sm">Flat 15% Discount</span>
              <h3 className="font-['Manrope'] text-2xl md:text-3xl font-bold text-white mt-2">
                Wood Chair Collection
              </h3>
              <p className="text-white/80 text-sm mt-3">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
              </p>
              <Button 
                className="mt-6 bg-[#1a4d2e] hover:bg-[#143d24] text-white rounded-full px-6 py-5 text-sm font-medium inline-flex items-center gap-2"
                data-testid="promo-wood-btn"
              >
                Shop Now
                <ArrowRight size={16} />
              </Button>
            </div>
            <div className="absolute bottom-0 right-0 w-1/2 h-full">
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
