import React, { useState, useEffect } from 'react';
import { Heart, Expand, ShoppingBag, Star } from 'lucide-react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCountdown } from '../hooks/useCountdown';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CountdownTimer = ({ endDate }) => {
  const timeLeft = useCountdown(endDate);
  
  return (
    <div className="absolute bottom-3 left-3 right-3 bg-[#f5a623] rounded-lg px-3 py-2 flex justify-center gap-2 text-white text-xs">
      <div className="text-center">
        <span className="font-bold text-sm">{String(timeLeft.days).padStart(2, '0')}</span>
        <p className="text-[10px]">Days</p>
      </div>
      <span className="font-bold">:</span>
      <div className="text-center">
        <span className="font-bold text-sm">{String(timeLeft.hours).padStart(2, '0')}</span>
        <p className="text-[10px]">Hours</p>
      </div>
      <span className="font-bold">:</span>
      <div className="text-center">
        <span className="font-bold text-sm">{String(timeLeft.minutes).padStart(2, '0')}</span>
        <p className="text-[10px]">Mins</p>
      </div>
      <span className="font-bold">:</span>
      <div className="text-center">
        <span className="font-bold text-sm">{String(timeLeft.seconds).padStart(2, '0')}</span>
        <p className="text-[10px]">Sec</p>
      </div>
    </div>
  );
};

const ProductCard = ({ product, saleEndDate }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = async () => {
    const success = await addToCart(product.id);
    if (success) {
      toast.success(`${product.name} added to cart!`);
    } else {
      toast.error('Failed to add to cart');
    }
  };

  const handleToggleWishlist = async () => {
    const success = await toggleWishlist(product.id);
    if (success) {
      if (isInWishlist(product.id)) {
        toast.info(`${product.name} removed from wishlist`);
      } else {
        toast.success(`${product.name} added to wishlist!`);
      }
    }
  };

  return (
    <div 
      className="bg-white rounded-xl overflow-hidden group transition-all duration-300 hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`product-card-${product.id}`}
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Discount Badge */}
        <div className="absolute top-3 left-3 bg-[#1a4d2e] text-white px-3 py-1 rounded-full text-xs font-bold">
          {product.discount}% off
        </div>
        
        {/* Hover Icons */}
        <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
          <button 
            onClick={handleToggleWishlist}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shadow-md ${
              isInWishlist(product.id) ? 'bg-red-500 text-white' : 'bg-white text-[#2d2d2d] hover:bg-[#1a4d2e] hover:text-white'
            }`}
            data-testid={`wishlist-btn-${product.id}`}
          >
            <Heart size={16} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
          </button>
          <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-[#2d2d2d] hover:bg-[#1a4d2e] hover:text-white transition-colors shadow-md">
            <Expand size={16} />
          </button>
          <button 
            onClick={handleAddToCart}
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-[#2d2d2d] hover:bg-[#1a4d2e] hover:text-white transition-colors shadow-md"
            data-testid={`add-to-cart-btn-${product.id}`}
          >
            <ShoppingBag size={16} />
          </button>
        </div>
        
        {/* Countdown Timer - only for first product */}
        {saleEndDate && (
          <CountdownTimer endDate={saleEndDate} />
        )}
      </div>
      
      {/* Product Details */}
      <div className="p-4">
        <span className="text-[#666666] text-xs uppercase tracking-wide">{product.category}</span>
        <h3 className="font-['Manrope'] font-semibold text-[#2d2d2d] mt-1 text-lg">{product.name}</h3>
        <div className="flex items-center gap-1 mt-1">
          <Star size={14} className="text-[#f5a623]" fill="#f5a623" />
          <span className="text-sm font-medium text-[#2d2d2d]">{product.rating}</span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-bold text-[#2d2d2d] text-lg">${product.price.toFixed(2)}</span>
          <span className="text-[#666666] line-through text-sm">${product.original_price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

const ProductsSection = () => {
  const [products, setProducts] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All Products');
  const [saleEndDate, setSaleEndDate] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const filters = ['All Products', 'Latest Products', 'Best Sellers', 'Featured Products'];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`${API}/products`);
        setProducts(response.data);
        
        // Get flash sale end date
        const saleResponse = await axios.get(`${API}/flash-sale`);
        setSaleEndDate(saleResponse.data.end_date);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchProducts();
  }, []);

  // Filter logic (for demo, Latest = first 4, Best Sellers = highest rated, Featured = highest discount)
  const getFilteredProducts = () => {
    switch (activeFilter) {
      case 'Latest Products':
        return products.slice(0, 4);
      case 'Best Sellers':
        return [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
      case 'Featured Products':
        return [...products].sort((a, b) => b.discount - a.discount).slice(0, 4);
      default:
        return products;
    }
  };

  const filteredProducts = getFilteredProducts();

  return (
    <section id="products" className="py-16 md:py-24 bg-[#f5f5f5]" data-testid="products-section">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-0.5 bg-[#f5a623]"></div>
            <span className="text-[#1a4d2e] font-medium text-sm tracking-wide">Our Products</span>
            <div className="w-8 h-0.5 bg-[#f5a623]"></div>
          </div>
          <h2 className="font-['Manrope'] text-3xl md:text-4xl font-bold text-[#2d2d2d]">
            Our Products Collections
          </h2>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12" data-testid="product-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-[#1a4d2e] text-white shadow-lg'
                  : 'bg-white text-[#2d2d2d] hover:bg-[#1a4d2e] hover:text-white'
              }`}
              data-testid={`filter-${filter.toLowerCase().replace(' ', '-')}`}
            >
              {filter}
            </button>
          ))}
        </div>
        
        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden animate-pulse">
                <div className="aspect-square bg-gray-200"></div>
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-5 bg-gray-200 rounded w-2/3"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                saleEndDate={index === 0 ? saleEndDate : null}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;
