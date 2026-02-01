import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import axios from 'axios';
import { Button } from './ui/button';
import { useCountdown } from '../hooks/useCountdown';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const FlashSaleSection = () => {
  const [saleEndDate, setSaleEndDate] = useState(null);
  
  useEffect(() => {
    const fetchSaleConfig = async () => {
      try {
        const response = await axios.get(`${API}/flash-sale`);
        setSaleEndDate(response.data.end_date);
      } catch (error) {
        console.error('Error fetching sale config:', error);
        // Default: 5 days from now
        const defaultEnd = new Date();
        defaultEnd.setDate(defaultEnd.getDate() + 5);
        setSaleEndDate(defaultEnd.toISOString());
      }
    };
    fetchSaleConfig();
  }, []);

  const timeLeft = useCountdown(saleEndDate);

  const timerBlocks = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Seconds' }
  ];

  return (
    <section className="py-16 bg-[#f5f5f5]" data-testid="flash-sale-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          {/* Left - Sale Info */}
          <div className="bg-[#e8f3ea] rounded-2xl p-8 md:p-12 text-center lg:text-left">
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#1a4d2e] mb-2">
              Flash Sale!
            </h2>
            <p className="text-[#666666] text-lg mb-8">
              Get 25% off - Limited Time Offer!
            </p>
            
            {/* Countdown Timer */}
            <div className="flex justify-center lg:justify-start gap-3 md:gap-6 mb-8" data-testid="flash-countdown">
              {timerBlocks.map((block, index) => (
                <React.Fragment key={block.label}>
                  <div className="text-center">
                    <div className="bg-white rounded-xl w-16 h-16 md:w-20 md:h-20 flex items-center justify-center shadow-md">
                      <span className="font-['Manrope'] text-2xl md:text-3xl font-bold text-[#2d2d2d]">
                        {String(block.value).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="text-[#666666] text-xs md:text-sm mt-2">{block.label}</p>
                  </div>
                  {index < timerBlocks.length - 1 && (
                    <div className="flex items-center text-[#2d2d2d] text-2xl md:text-3xl font-bold -mt-6">:</div>
                  )}
                </React.Fragment>
              ))}
            </div>
            
            <Button 
              className="bg-[#1a4d2e] hover:bg-[#143d24] text-white rounded-full px-8 py-6 text-base font-medium inline-flex items-center gap-2 transition-all hover:-translate-y-1"
              data-testid="flash-sale-shop-btn"
            >
              Shop Now
              <ArrowRight size={18} />
            </Button>
          </div>
          
          {/* Right - Images */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden h-64 md:h-80">
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=500&fit=crop"
                alt="Kitchen Interior"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden h-64 md:h-80">
              <img 
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&h=500&fit=crop"
                alt="Living Room"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlashSaleSection;
