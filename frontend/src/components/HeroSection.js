import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { Button } from './ui/button';

const HeroSection = () => {
  const customerAvatars = [
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  ];

  return (
    <section id="home" className="bg-[#f5f5f5] py-12 md:py-20" data-testid="hero-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#1a4d2e]"></div>
              <span className="text-[#1a4d2e] font-medium text-sm tracking-wide uppercase">
                The Best Online Furniture Store
              </span>
            </div>
            
            <h1 className="font-['Manrope'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2d2d2d] leading-tight">
              Explore Our Modern{' '}
              <span className="text-[#1a4d2e]">Furniture</span>{' '}
              Collection
            </h1>
            
            <p className="text-[#666666] text-base md:text-lg leading-relaxed max-w-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                className="bg-[#1a4d2e] hover:bg-[#143d24] text-white rounded-full px-8 py-6 text-base font-medium inline-flex items-center gap-2 transition-all hover:-translate-y-1"
                data-testid="shop-now-btn"
              >
                Shop Now
                <ArrowRight size={18} />
              </Button>
              <Button 
                variant="outline"
                className="border-2 border-[#1a4d2e] text-[#1a4d2e] hover:bg-[#1a4d2e] hover:text-white rounded-full px-8 py-6 text-base font-medium transition-all"
                data-testid="view-products-btn"
              >
                View All Products
              </Button>
            </div>
            
            {/* Customer Rating */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                {customerAvatars.map((avatar, index) => (
                  <img
                    key={index}
                    src={avatar}
                    alt={`Customer ${index + 1}`}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-[#f5a623] text-white px-3 py-1 rounded-full">
                  <Star size={14} fill="currentColor" />
                  <span className="font-bold text-sm">5.0</span>
                </div>
                <span className="text-[#666666] text-sm">Ratings++</span>
              </div>
            </div>
          </div>
          
          {/* Right Content - Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Large Image */}
              <div className="col-span-1 row-span-2">
                <div className="relative h-full min-h-[400px] md:min-h-[500px] rounded-2xl overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&h=800&fit=crop"
                    alt="Living Room"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-4">
                    <h3 className="font-['Manrope'] font-semibold text-[#2d2d2d]">Living Room</h3>
                    <p className="text-[#666666] text-sm">2,500+ Items</p>
                  </div>
                </div>
              </div>
              
              {/* Small Images */}
              <div className="space-y-4">
                <div className="relative h-48 md:h-60 rounded-2xl overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop"
                    alt="Bedroom"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg p-3">
                    <h3 className="font-['Manrope'] font-semibold text-[#2d2d2d] text-sm">Bed Room</h3>
                    <p className="text-[#666666] text-xs">1,200+ Items</p>
                  </div>
                </div>
                
                <div className="relative h-48 md:h-56 rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=300&fit=crop"
                    alt="Modern Interior"
                    className="w-full h-full object-cover"
                  />
                  {/* 24/7 Support Badge */}
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <div className="w-10 h-10 rounded-full bg-[#1a4d2e] flex items-center justify-center text-white shadow-lg">
                      <ArrowRight size={16} />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#f5a623] flex items-center justify-center text-white shadow-lg">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 24/7 Support Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:-right-6 lg:top-1/2 lg:-translate-y-1/2 bg-[#1a4d2e] text-white rounded-full w-24 h-24 flex flex-col items-center justify-center shadow-xl z-10">
              <span className="font-bold text-lg">24/7</span>
              <span className="text-xs">Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
