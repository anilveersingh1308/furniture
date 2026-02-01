import React, { useState, useEffect } from 'react';
import { Heart, Expand, Info, Star, ArrowRight } from 'lucide-react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const DealCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const handleAddToCart = async () => {
    const success = await addToCart(product.id);
    if (success) {
      toast.success(`${product.name} added to cart!`);
    }
  };

  const handleToggleWishlist = async () => {
    await toggleWishlist(product.id);
  };

  return (
    <div 
      className="bg-white rounded-2xl overflow-hidden flex flex-col md:flex-row group hover:shadow-xl transition-all duration-300"
      data-testid={`deal-card-${product.id}`}
    >
      {/* Image */}
      <div className="relative w-full md:w-2/5 aspect-square md:aspect-auto">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {/* Discount Badge */}
        <div className="absolute top-4 left-4 bg-[#1a4d2e] text-white px-3 py-1 rounded-full text-sm font-bold">
          {product.discount}% off
        </div>
        {/* Hover Icons */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button 
            onClick={handleToggleWishlist}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-colors ${
              isInWishlist(product.id) ? 'bg-red-500 text-white' : 'bg-white text-[#2d2d2d] hover:bg-[#1a4d2e] hover:text-white'
            }`}
          >
            <Heart size={16} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
          </button>
          <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-[#2d2d2d] hover:bg-[#1a4d2e] hover:text-white transition-colors shadow-md">
            <Expand size={16} />
          </button>
          <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-[#2d2d2d] hover:bg-[#1a4d2e] hover:text-white transition-colors shadow-md">
            <Info size={16} />
          </button>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
        <span className="text-[#666666] text-xs uppercase tracking-wide">{product.category}</span>
        <h3 className="font-['Manrope'] font-bold text-xl md:text-2xl text-[#2d2d2d] mt-2">{product.name}</h3>
        <div className="flex items-center gap-3 mt-3">
          <span className="font-bold text-[#2d2d2d] text-2xl">${product.price.toFixed(2)}</span>
          <span className="text-[#666666] line-through">${product.original_price.toFixed(2)}</span>
        </div>
        <div className="flex items-center gap-1 mt-2">
          <Star size={16} className="text-[#f5a623]" fill="#f5a623" />
          <span className="font-medium text-[#2d2d2d]">{product.rating}</span>
        </div>
        <p className="text-[#666666] text-sm mt-4 leading-relaxed">
          {product.description || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt'}
        </p>
        <button 
          onClick={handleAddToCart}
          className="mt-6 text-[#1a4d2e] font-medium inline-flex items-center gap-2 hover:gap-3 transition-all"
          data-testid={`deal-shop-btn-${product.id}`}
        >
          Shop Now
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

const DealsSection = () => {
  const [deals, setDeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const response = await axios.get(`${API}/products`);
        // Get products with highest discount for deals
        const sortedByDiscount = [...response.data].sort((a, b) => b.discount - a.discount);
        setDeals(sortedByDiscount.slice(0, 2));
      } catch (error) {
        console.error('Error fetching deals:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDeals();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-white" data-testid="deals-section">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-0.5 bg-[#f5a623]"></div>
              <span className="text-[#1a4d2e] font-medium text-sm tracking-wide">Today Deals</span>
            </div>
            <h2 className="font-['Manrope'] text-3xl md:text-4xl font-bold text-[#2d2d2d]">
              Deals of the Day
            </h2>
          </div>
          <p className="text-[#666666] max-w-md text-right hidden md:block">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
          </p>
        </div>
        
        {/* Deal Cards */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <div key={i} className="bg-gray-100 rounded-2xl h-80 animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {deals.map((product) => (
              <DealCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default DealsSection;
