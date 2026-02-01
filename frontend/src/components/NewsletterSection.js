import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import axios from 'axios';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    
    setIsLoading(true);
    try {
      const response = await axios.post(`${API}/newsletter/subscribe`, { email });
      if (response.data.status === 'exists') {
        toast.info('You are already subscribed!');
      } else {
        toast.success('Successfully subscribed! Check your email for 20% discount code.');
      }
      setEmail('');
    } catch (error) {
      console.error('Error subscribing:', error);
      toast.error('Failed to subscribe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="newsletter" className="py-16 md:py-24 bg-white relative overflow-hidden" data-testid="newsletter-section">
      {/* Decorative dots */}
      <div className="absolute top-8 right-8 opacity-20">
        <div className="grid grid-cols-6 gap-2">
          {[...Array(36)].map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full bg-[#1a4d2e]"></div>
          ))}
        </div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 max-w-2xl text-center relative z-10">
        {/* Section Header */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-0.5 bg-[#f5a623]"></div>
          <span className="text-[#1a4d2e] font-medium text-sm tracking-wide">Our Newsletter</span>
          <div className="w-8 h-0.5 bg-[#f5a623]"></div>
        </div>
        
        <h2 className="font-['Manrope'] text-2xl md:text-3xl lg:text-4xl font-bold text-[#2d2d2d] leading-tight">
          Subscribe to Our Newsletter to Get{' '}
          <span className="text-[#1a4d2e]">Updates to Our Latest Collection</span>
        </h2>
        
        <p className="text-[#666666] mt-4">
          Get 20% off on your first order just by subscribing to our newsletter
        </p>
        
        {/* Newsletter Form */}
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" data-testid="newsletter-form">
          <div className="flex-1 relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1a4d2e] w-5 h-5" />
            <Input
              type="email"
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-12 h-14 rounded-full border-gray-200 focus:border-[#1a4d2e] focus:ring-[#1a4d2e]"
              data-testid="newsletter-email-input"
            />
          </div>
          <Button 
            type="submit"
            disabled={isLoading}
            className="bg-[#f5a623] hover:bg-[#d99018] text-white rounded-full h-14 px-8 font-medium transition-all hover:-translate-y-0.5"
            data-testid="newsletter-submit-btn"
          >
            {isLoading ? 'Subscribing...' : 'Subscribe'}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSection;
