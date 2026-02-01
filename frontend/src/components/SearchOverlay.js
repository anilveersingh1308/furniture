import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, X, Clock, TrendingUp, Sparkles, ArrowRight, 
  Star, Package, DollarSign, Zap, Loader2, ChevronRight
} from 'lucide-react';
import axios from 'axios';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

// Categories for quick browsing
const categories = [
  { name: 'Chair', icon: '🪑', color: 'from-orange-400 to-orange-600' },
  { name: 'Sofa', icon: '🛋️', color: 'from-blue-400 to-blue-600' },
  { name: 'Table', icon: '🪵', color: 'from-amber-400 to-amber-600' },
  { name: 'Bed', icon: '🛏️', color: 'from-purple-400 to-purple-600' },
  { name: 'Desk', icon: '🖥️', color: 'from-cyan-400 to-cyan-600' },
  { name: 'Lighting', icon: '💡', color: 'from-yellow-400 to-yellow-600' },
  { name: 'Storage', icon: '🗄️', color: 'from-green-400 to-green-600' },
  { name: 'Nightstand', icon: '🛒', color: 'from-pink-400 to-pink-600' },
];

// Price ranges
const priceRanges = [
  { label: 'Under $100', min: 0, max: 100 },
  { label: '$100 - $300', min: 100, max: 300 },
  { label: '$300 - $500', min: 300, max: 500 },
  { label: '$500+', min: 500, max: 10000 },
];

// Trending searches
const trendingSearches = ['Modern Chair', 'Leather Sofa', 'Oak Table', 'King Bed', 'Standing Desk', 'Pendant Light'];

// Recent searches helpers
const getRecentSearches = () => {
  try {
    return JSON.parse(localStorage.getItem('recentSearches')) || [];
  } catch {
    return [];
  }
};

const addRecentSearch = (query) => {
  if (!query.trim()) return;
  const recent = getRecentSearches();
  const filtered = recent.filter(s => s.toLowerCase() !== query.toLowerCase());
  const updated = [query, ...filtered].slice(0, 8);
  localStorage.setItem('recentSearches', JSON.stringify(updated));
};

const clearRecentSearches = () => {
  localStorage.removeItem('recentSearches');
};

const SearchOverlay = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const overlayRef = useRef(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  // Load recent searches and trending products
  useEffect(() => {
    if (isOpen) {
      setRecentSearches(getRecentSearches());
      fetchTrendingProducts();
      // Focus input after animation
      setTimeout(() => inputRef.current?.focus(), 100);
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setSearchQuery('');
      setSuggestions([]);
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Fetch trending products
  const fetchTrendingProducts = async () => {
    try {
      const response = await axios.get(`${API}/products?limit=4&sort=rating`);
      // Handle both direct array response and nested data
      const data = response.data;
      if (Array.isArray(data)) {
        setTrendingProducts(data);
      } else if (data.products && Array.isArray(data.products)) {
        setTrendingProducts(data.products);
      } else {
        setTrendingProducts([]);
      }
    } catch (error) {
      console.error('Error fetching trending:', error);
      setTrendingProducts([]);
    }
  };

  // Fetch suggestions with debounce
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchQuery.trim().length >= 2) {
        setLoading(true);
        try {
          const response = await axios.get(`${API}/products/search/suggestions?q=${encodeURIComponent(searchQuery)}`);
          const data = response.data;
          // Handle the suggestions format from API: {suggestions: [{type, value}, ...]}
          let suggestionsData = [];
          if (data.suggestions && Array.isArray(data.suggestions)) {
            suggestionsData = data.suggestions.map(s => typeof s === 'string' ? s : s.value);
          } else if (Array.isArray(data)) {
            suggestionsData = data.map(s => typeof s === 'string' ? s : s.value);
          }
          setSuggestions(suggestionsData.filter(Boolean).slice(0, 8));
        } catch (error) {
          console.error('Suggestions error:', error);
          setSuggestions([]);
        }
        setLoading(false);
      } else {
        setSuggestions([]);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Handle search submit
  const handleSearch = useCallback((e) => {
    e?.preventDefault();
    if (searchQuery.trim()) {
      addRecentSearch(searchQuery.trim());
      navigate(`/collections?search=${encodeURIComponent(searchQuery.trim())}`);
      onClose();
    }
  }, [searchQuery, navigate, onClose]);

  // Handle suggestion/recent click
  const handleSearchClick = useCallback((query) => {
    addRecentSearch(query);
    navigate(`/collections?search=${encodeURIComponent(query)}`);
    onClose();
  }, [navigate, onClose]);

  // Handle category click
  const handleCategoryClick = useCallback((category) => {
    navigate(`/collections/${category}`);
    onClose();
  }, [navigate, onClose]);

  // Handle price range click
  const handlePriceClick = useCallback((min, max) => {
    navigate(`/collections?min_price=${min}&max_price=${max}`);
    onClose();
  }, [navigate, onClose]);

  // Handle clear recent
  const handleClearRecent = () => {
    clearRecentSearches();
    setRecentSearches([]);
  };

  // Handle overlay click
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="fixed inset-x-0 top-0 bg-white shadow-2xl animate-in slide-in-from-top duration-300 max-h-[90vh] overflow-hidden flex flex-col">
        {/* Search Header */}
        <div className="bg-gradient-to-r from-[#1a4d2e] to-[#2d6b3f] px-4 md:px-8 py-6 md:py-8">
          <div className="max-w-5xl mx-auto">
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 md:top-6 md:right-8 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Title */}
            <div className="mb-6 pr-12">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-[#f5a623]" />
                <span className="text-white/80 text-sm font-medium">Advanced Search</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Find Your Perfect Furniture
              </h2>
            </div>

            {/* Search Input */}
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                {loading ? (
                  <Loader2 className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1a4d2e] animate-spin" />
                ) : (
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                )}
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for chairs, sofas, tables, beds..."
                  className="w-full h-14 md:h-16 pl-14 pr-36 text-lg border-0 rounded-2xl focus:ring-4 focus:ring-white/20 bg-white shadow-xl placeholder:text-gray-400"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSuggestions([]);
                      inputRef.current?.focus();
                    }}
                    className="absolute right-28 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
                <Button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-10 md:h-12 px-5 md:px-6 bg-[#1a4d2e] hover:bg-[#143d24] text-white rounded-xl"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>
            </form>

            {/* Quick suggestions below search */}
            <div className="flex flex-wrap gap-2 mt-4">
              {['Chair', 'Sofa', 'Table', 'Modern', 'Wood', 'Leather'].map((term) => (
                <button
                  key={term}
                  onClick={() => handleSearchClick(term)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm rounded-full transition-colors border border-white/10"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Search Results / Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-6">
            
            {/* Live Suggestions */}
            {searchQuery && suggestions.length > 0 && (
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4 flex items-center gap-2">
                  <Search className="w-4 h-4" /> Suggestions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={`sug-${suggestion}-${index}`}
                      onClick={() => handleSearchClick(suggestion)}
                      className="flex items-center gap-4 p-4 bg-gray-50 hover:bg-[#1a4d2e]/5 rounded-xl transition-all group text-left"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#1a4d2e]/10 group-hover:bg-[#1a4d2e] flex items-center justify-center transition-colors">
                        <Search className="w-4 h-4 text-[#1a4d2e] group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-[#2d2d2d] font-medium flex-1">{suggestion}</span>
                      <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-[#1a4d2e] group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleSearch}
                  className="mt-4 w-full py-3 text-[#1a4d2e] font-medium hover:bg-[#1a4d2e]/5 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  See all results for "{searchQuery}" <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* When no search query */}
            {!searchQuery && (
              <>
                {/* Tabs */}
                <div className="flex gap-2 mb-6 border-b border-gray-100 pb-4">
                  {[
                    { id: 'all', label: 'All', icon: Sparkles },
                    { id: 'categories', label: 'Categories', icon: Package },
                    { id: 'price', label: 'By Price', icon: DollarSign },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        activeTab === tab.id
                          ? 'bg-[#1a4d2e] text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* All Tab Content */}
                {activeTab === 'all' && (
                  <div className="space-y-8">
                    {/* Recent Searches */}
                    {recentSearches.length > 0 && (
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide flex items-center gap-2">
                            <Clock className="w-4 h-4" /> Recent Searches
                          </h3>
                          <button
                            onClick={handleClearRecent}
                            className="text-xs text-red-500 hover:text-red-600 font-medium"
                          >
                            Clear All
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {recentSearches.map((search, index) => (
                            <button
                              key={`recent-${search}-${index}`}
                              onClick={() => handleSearchClick(search)}
                              className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 hover:bg-[#1a4d2e] hover:text-white text-gray-600 rounded-full transition-all hover:scale-105"
                            >
                              <Clock className="w-3.5 h-3.5" />
                              {search}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Trending Searches */}
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" /> Trending Now
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {trendingSearches.map((search, index) => (
                          <button
                            key={`trend-${search}-${index}`}
                            onClick={() => handleSearchClick(search)}
                            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 hover:border-[#1a4d2e] hover:bg-[#1a4d2e] hover:text-white text-gray-600 rounded-full transition-all shadow-sm hover:shadow-md hover:scale-105"
                          >
                            <Zap className="w-3.5 h-3.5 text-[#f5a623]" />
                            {search}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quick Categories */}
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4 flex items-center gap-2">
                        <Package className="w-4 h-4" /> Browse Categories
                      </h3>
                      <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
                        {categories.map((cat) => (
                          <button
                            key={cat.name}
                            onClick={() => handleCategoryClick(cat.name)}
                            className="group flex flex-col items-center gap-2 p-4 bg-gray-50 hover:bg-gradient-to-br hover:from-[#1a4d2e] hover:to-[#2d6b3f] rounded-2xl transition-all hover:scale-105 hover:shadow-lg"
                          >
                            <span className="text-3xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                            <span className="text-xs font-medium text-gray-600 group-hover:text-white transition-colors">{cat.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Trending Products */}
                    {trendingProducts.length > 0 && (
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide flex items-center gap-2">
                            <Star className="w-4 h-4" /> Top Rated Products
                          </h3>
                          <button
                            onClick={() => {
                              navigate('/collections?sort=rating');
                              onClose();
                            }}
                            className="text-xs text-[#1a4d2e] hover:underline font-medium flex items-center gap-1"
                          >
                            View All <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {trendingProducts.slice(0, 4).map((product) => (
                            <button
                              key={product._id || product.id}
                              onClick={() => {
                                navigate(`/product/${product._id || product.id}`);
                                onClose();
                              }}
                              className="group text-left bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all hover:border-[#1a4d2e]/20"
                            >
                              <div className="aspect-square overflow-hidden bg-gray-50">
                                <img
                                  src={product.image || product.images?.[0] || 'https://placehold.co/400x400/e5e7eb/9ca3af?text=No+Image'}
                                  alt={product.name}
                                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                  onError={(e) => { e.target.src = 'https://placehold.co/400x400/e5e7eb/9ca3af?text=No+Image'; }}
                                />
                              </div>
                              <div className="p-3">
                                <p className="text-xs text-[#1a4d2e] font-medium">{product.category}</p>
                                <h4 className="font-semibold text-[#2d2d2d] text-sm truncate group-hover:text-[#1a4d2e] transition-colors">
                                  {product.name}
                                </h4>
                                <div className="flex items-center gap-1 mt-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={`star-${product._id || product.id}-${i}`}
                                      className={`w-3 h-3 ${
                                        i < Math.round(product.rating || product.average_rating || 4)
                                          ? 'text-[#f5a623] fill-[#f5a623]'
                                          : 'text-gray-200'
                                      }`}
                                    />
                                  ))}
                                </div>
                                <p className="text-[#1a4d2e] font-bold mt-1">${product.price?.toFixed(2)}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Categories Tab */}
                {activeTab === 'categories' && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {categories.map((cat) => (
                      <button
                        key={cat.name}
                        onClick={() => handleCategoryClick(cat.name)}
                        className={`group relative overflow-hidden rounded-2xl aspect-square bg-gradient-to-br ${cat.color} p-6 text-white hover:scale-[1.02] transition-all shadow-lg hover:shadow-xl`}
                      >
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                        <div className="relative h-full flex flex-col items-center justify-center">
                          <span className="text-6xl mb-3 group-hover:scale-125 group-hover:-rotate-12 transition-all drop-shadow-lg">
                            {cat.icon}
                          </span>
                          <h3 className="font-bold text-xl">{cat.name}</h3>
                          <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                              Browse <ArrowRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* Price Tab */}
                {activeTab === 'price' && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {priceRanges.map((range) => (
                      <button
                        key={range.label}
                        onClick={() => handlePriceClick(range.min, range.max)}
                        className="group p-6 md:p-8 bg-white border-2 border-gray-100 rounded-2xl hover:border-[#1a4d2e] hover:shadow-xl transition-all hover:scale-[1.02]"
                      >
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1a4d2e]/10 to-[#1a4d2e]/5 group-hover:from-[#1a4d2e] group-hover:to-[#2d6b3f] flex items-center justify-center mb-4 transition-all group-hover:scale-110 mx-auto">
                          <DollarSign className="w-7 h-7 text-[#1a4d2e] group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="font-bold text-[#2d2d2d] text-xl text-center">{range.label}</h3>
                        <p className="text-sm text-gray-500 text-center mt-1">
                          {range.max === 10000 ? 'Luxury pieces' : `${range.min === 0 ? 'Budget' : 'Quality'} picks`}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Footer hint */}
        <div className="border-t border-gray-100 px-4 md:px-8 py-3 bg-gray-50">
          <div className="max-w-5xl mx-auto flex items-center justify-between text-sm text-gray-500">
            <span>Press <kbd className="px-2 py-0.5 bg-white rounded border border-gray-200 text-xs font-mono">ESC</kbd> to close</span>
            <span>🔍 Find your perfect furniture</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
