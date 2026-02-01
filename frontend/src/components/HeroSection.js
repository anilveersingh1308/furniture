import React from 'react';
import { Link } from 'react-router-dom';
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
    <section id="home" className="bg-[#f5f5f5] py-8 md:py-16 lg:py-20" data-testid="hero-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-5 md:space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#1a4d2e]"></div>
              <span className="text-[#1a4d2e] font-medium text-xs md:text-sm tracking-wide">
                The Best Online Furniture Store
              </span>
            </div>
            
            <h1 className="font-['Manrope'] text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold text-[#2d2d2d] leading-[1.1]">
              Explore Our Modern{' '}
              <span className="text-[#1a4d2e]">Furniture</span>{' '}
              Collection
            </h1>
            
            <p className="text-[#666666] text-sm md:text-base leading-relaxed max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link to="/collections">
                <Button 
                  className="bg-[#1a4d2e] hover:bg-[#143d24] text-white rounded-full px-6 md:px-8 py-5 md:py-6 text-sm md:text-base font-medium inline-flex items-center gap-2 transition-all hover:-translate-y-1 shadow-lg hover:shadow-xl w-full sm:w-auto"
                  data-testid="shop-now-btn"
                >
                  Shop Now
                  <ArrowRight size={16} />
                </Button>
              </Link>
              <Link to="/collections">
                <Button 
                  variant="outline"
                  className="border-2 border-[#1a4d2e] text-[#1a4d2e] hover:bg-[#1a4d2e] hover:text-white rounded-full px-6 md:px-8 py-5 md:py-6 text-sm md:text-base font-medium transition-all w-full sm:w-auto"
                  data-testid="view-products-btn"
                >
                  View All Products
                </Button>
              </Link>
            </div>
            
            {/* Customer Rating */}
            <div className="flex items-center gap-3 md:gap-4 pt-2">
              <div className="flex -space-x-2">
                {customerAvatars.map((avatar, index) => (
                  <img
                    key={index}
                    src={avatar}
                    alt={`Customer ${index + 1}`}
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white object-cover shadow-sm"
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-[#f5a623] text-white px-2.5 py-1 rounded-full">
                  <Star size={12} fill="currentColor" />
                  <span className="font-bold text-xs md:text-sm">5.0</span>
                </div>
                <span className="text-[#666666] text-xs md:text-sm">Ratings</span>
              </div>
            </div>
          </div>
          
          {/* Right Content - Image Grid */}
          <div className="relative mt-8 lg:mt-0">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {/* Large Image */}
              <div className="col-span-1 row-span-2">
                <Link to="/collections/Living Room" className="relative h-full min-h-[320px] md:min-h-[420px] lg:min-h-[480px] rounded-2xl overflow-hidden group block">
                  <img
                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&h=800&fit=crop"
                    alt="Living Room"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 right-3 md:right-4 bg-white/95 backdrop-blur-sm rounded-lg md:rounded-xl p-3 md:p-4 shadow-lg">
                    <h3 className="font-['Manrope'] font-semibold text-[#2d2d2d] text-sm md:text-base">Living Room</h3>
                    <p className="text-[#666666] text-xs md:text-sm">2,500+ Items</p>
                  </div>
                </Link>
              </div>
              
              {/* Small Images */}
              <div className="space-y-3 md:space-y-4">
                <Link to="/collections/Bedroom" className="relative h-36 md:h-48 lg:h-56 rounded-2xl overflow-hidden group block">
                  <img
                    src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop"
                    alt="Bedroom"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-2 md:bottom-3 left-2 md:left-3 right-2 md:right-3 bg-white/95 backdrop-blur-sm rounded-lg p-2 md:p-3 shadow-lg">
                    <h3 className="font-['Manrope'] font-semibold text-[#2d2d2d] text-xs md:text-sm">Bed Room</h3>
                    <p className="text-[#666666] text-[10px] md:text-xs">1,200+ Items</p>
                  </div>
                </Link>
                
                <Link to="/collections/Home Office" className="relative h-36 md:h-48 lg:h-52 rounded-2xl overflow-hidden group block">
                  <img
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=300&fit=crop"
                    alt="Modern Interior"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-2 md:bottom-3 left-2 md:left-3 right-2 md:right-3 bg-white/95 backdrop-blur-sm rounded-lg p-2 md:p-3 shadow-lg">
                    <h3 className="font-['Manrope'] font-semibold text-[#2d2d2d] text-xs md:text-sm">Home Office</h3>
                    <p className="text-[#666666] text-[10px] md:text-xs">800+ Items</p>
                  </div>
                </Link>
              </div>
            </div>
            
            {/* 24/7 Support Badge */}
            <div className="absolute -bottom-4 md:-bottom-6 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:-right-4 lg:bottom-8 bg-[#1a4d2e] text-white rounded-full w-20 h-20 md:w-24 md:h-24 flex flex-col items-center justify-center shadow-xl z-10">
              <span className="font-bold text-base md:text-lg">24/7</span>
              <span className="text-[10px] md:text-xs">Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
