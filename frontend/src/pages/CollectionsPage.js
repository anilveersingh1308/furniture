import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useSearchParams, useParams } from 'react-router-dom';
import { 
  Heart, ShoppingBag, Star, SlidersHorizontal, X,
  ChevronRight, Grid3X3, LayoutList, Search, Filter, Package,
  RotateCcw, Check, Sparkles, TrendingUp, DollarSign, Clock
} from 'lucide-react';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Slider } from '../components/ui/slider';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../components/ui/tooltip';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { toast } from 'sonner';
import Header from '../components/Header';
import Footer from '../components/Footer';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const categories = [
  { name: 'All Products', value: 'All Products', icon: '🏠' },
  { name: 'Chair', value: 'Chair', icon: '🪑' },
  { name: 'Sofa', value: 'Sofa', icon: '🛋️' },
  { name: 'Table', value: 'Table', icon: '🪵' },
  { name: 'Bed', value: 'Bed', icon: '🛏️' },
  { name: 'Desk', value: 'Desk', icon: '🖥️' },
  { name: 'Lighting', value: 'Lighting', icon: '💡' },
  { name: 'Storage', value: 'Storage', icon: '🗄️' },
  { name: 'Nightstand', value: 'Nightstand', icon: '🛒' }
];

const collections = [
  { name: 'All Collections', value: 'All', icon: '✨' },
  { name: 'Living Room', value: 'Living Room', icon: '🛋️' },
  { name: 'Bedroom', value: 'Bedroom', icon: '🛏️' },
  { name: 'Dining Room', value: 'Dining Room', icon: '🍽️' },
  { name: 'Home Office', value: 'Home Office', icon: '💼' },
  { name: 'Lighting', value: 'Lighting', icon: '💡' },
  { name: 'Accent Furniture', value: 'Accent Furniture', icon: '🎨' }
];

const ratingOptions = [
  { label: '4 Stars & Up', value: 4 },
  { label: '3 Stars & Up', value: 3 },
  { label: '2 Stars & Up', value: 2 },
  { label: '1 Star & Up', value: 1 }
];

const quickPriceFilters = [
  { label: 'Under $50', min: 0, max: 50 },
  { label: '$50 - $100', min: 50, max: 100 },
  { label: '$100 - $200', min: 100, max: 200 },
  { label: '$200 - $500', min: 200, max: 500 },
  { label: '$500+', min: 500, max: 1000 }
];

const sortOptions = [
  { value: 'newest', label: 'Newest First', icon: Clock },
  { value: 'price_asc', label: 'Price: Low to High', icon: TrendingUp },
  { value: 'price_desc', label: 'Price: High to Low', icon: DollarSign },
  { value: 'rating', label: 'Top Rated', icon: Star }
];

// Debounce hook for search
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

const CollectionsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { category: urlCategory } = useParams(); // Get category from URL path like /collections/Chair
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [categoryCounts, setCategoryCounts] = useState({});
  
  // Filters - initialize from URL params or path param
  // Priority: URL path param > query param > default
  const getInitialCategory = () => {
    if (urlCategory) {
      // Map URL-friendly names to category names
      const categoryMap = {
        'chair': 'Chair',
        'chairs': 'Chair',
        'sofa': 'Sofa',
        'sofas': 'Sofa',
        'table': 'Table',
        'tables': 'Table',
        'bed': 'Bed',
        'beds': 'Bed',
        'desk': 'Desk',
        'desks': 'Desk',
        'lighting': 'Lighting',
        'storage': 'Storage',
        'nightstand': 'Nightstand',
        'nightstands': 'Nightstand'
      };
      return categoryMap[urlCategory.toLowerCase()] || urlCategory;
    }
    return searchParams.get('category') || 'All Products';
  };
  
  const [selectedCategory, setSelectedCategory] = useState(getInitialCategory());
  const [selectedCollection, setSelectedCollection] = useState(searchParams.get('collection') || 'All');
  const [priceRange, setPriceRange] = useState([
    Number(searchParams.get('min_price')) || 0,
    Number(searchParams.get('max_price')) || 1000
  ]);
  const [minRating, setMinRating] = useState(Number(searchParams.get('rating')) || 0);
  const [inStockOnly, setInStockOnly] = useState(searchParams.get('in_stock') === 'true');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'newest');
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || ''); // What user is typing
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || ''); // Committed search (used for filtering)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Debounce price range only (search is now manual)
  const debouncedPriceRange = useDebounce(priceRange, 500);

  // Handle search submission (button click or Enter key)
  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    setSearchQuery(searchInput.trim());
  };

  // Handle Enter key in search input
  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearchSubmit(e);
    }
  };

  // Clear search
  const clearSearch = () => {
    setSearchInput('');
    setSearchQuery('');
  };

  // Sync state when URL search params change (e.g., from SearchOverlay navigation)
  useEffect(() => {
    const urlSearch = searchParams.get('search') || '';
    const urlMinPrice = Number(searchParams.get('min_price')) || 0;
    const urlMaxPrice = Number(searchParams.get('max_price')) || 1000;
    const urlCategory = searchParams.get('category');
    const urlSort = searchParams.get('sort');
    
    // Update search if different
    if (urlSearch !== searchQuery) {
      setSearchInput(urlSearch);
      setSearchQuery(urlSearch);
    }
    // Update price range if different
    if (urlMinPrice !== priceRange[0] || urlMaxPrice !== priceRange[1]) {
      setPriceRange([urlMinPrice, urlMaxPrice]);
    }
    // Update category if specified in query params (not URL path)
    if (urlCategory && urlCategory !== selectedCategory) {
      setSelectedCategory(urlCategory);
    }
    // Update sort if specified
    if (urlSort && urlSort !== sortBy) {
      setSortBy(urlSort);
    }
  }, [searchParams]); // eslint-disable-line react-hooks/exhaustive-deps

  // Fetch category counts
  useEffect(() => {
    const fetchCategoryCounts = async () => {
      try {
        const response = await axios.get(`${API}/products/categories`);
        const counts = {};
        response.data.forEach(cat => {
          counts[cat._id] = cat.count;
        });
        setCategoryCounts(counts);
      } catch (error) {
        console.error('Error fetching category counts:', error);
      }
    };
    fetchCategoryCounts();
  }, []);

  // Update category when URL path changes (e.g., /collections/Chair)
  useEffect(() => {
    if (urlCategory) {
      const categoryMap = {
        'chair': 'Chair',
        'chairs': 'Chair',
        'sofa': 'Sofa',
        'sofas': 'Sofa',
        'table': 'Table',
        'tables': 'Table',
        'bed': 'Bed',
        'beds': 'Bed',
        'desk': 'Desk',
        'desks': 'Desk',
        'lighting': 'Lighting',
        'storage': 'Storage',
        'nightstand': 'Nightstand',
        'nightstands': 'Nightstand'
      };
      const mappedCategory = categoryMap[urlCategory.toLowerCase()] || urlCategory;
      setSelectedCategory(mappedCategory);
    }
  }, [urlCategory]);

  // Update URL params when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedCategory !== 'All Products') params.set('category', selectedCategory);
    if (selectedCollection !== 'All') params.set('collection', selectedCollection);
    if (debouncedPriceRange[0] > 0) params.set('min_price', debouncedPriceRange[0].toString());
    if (debouncedPriceRange[1] < 1000) params.set('max_price', debouncedPriceRange[1].toString());
    if (minRating > 0) params.set('rating', minRating.toString());
    if (inStockOnly) params.set('in_stock', 'true');
    if (sortBy && sortBy !== 'newest') params.set('sort', sortBy);
    if (searchQuery) params.set('search', searchQuery);
    
    setSearchParams(params, { replace: true });
  }, [selectedCategory, selectedCollection, debouncedPriceRange, minRating, inStockOnly, sortBy, searchQuery, setSearchParams]);

  // Fetch products when filters change
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory !== 'All Products') params.append('category', selectedCategory);
      if (selectedCollection !== 'All') params.append('collection', selectedCollection);
      if (debouncedPriceRange[0] > 0) params.append('min_price', debouncedPriceRange[0]);
      if (debouncedPriceRange[1] < 1000) params.append('max_price', debouncedPriceRange[1]);
      if (minRating > 0) params.append('rating', minRating);
      if (inStockOnly) params.append('in_stock', 'true');
      if (sortBy) params.append('sort', sortBy);
      if (searchQuery) params.append('search', searchQuery);
      
      const response = await axios.get(`${API}/products?${params.toString()}`);
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Failed to load products');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, selectedCollection, debouncedPriceRange, minRating, inStockOnly, sortBy, searchQuery]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleAddToCart = async (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    const success = await addToCart(product.id);
    if (success) {
      toast.success(`${product.name} added to cart!`);
    }
  };

  const handleToggleWishlist = async (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    await toggleWishlist(product.id);
    if (isInWishlist(product.id)) {
      toast.info(`${product.name} removed from wishlist`);
    } else {
      toast.success(`${product.name} added to wishlist!`);
    }
  };

  const clearFilters = () => {
    setSelectedCategory('All Products');
    setSelectedCollection('All');
    setPriceRange([0, 1000]);
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('newest');
    setSearchInput('');
    setSearchQuery('');
    setSearchParams({});
  };

  // Count active filters
  const activeFilterCount = [
    selectedCategory !== 'All Products',
    selectedCollection !== 'All',
    priceRange[0] > 0 || priceRange[1] < 1000,
    minRating > 0,
    inStockOnly,
    searchQuery !== ''
  ].filter(Boolean).length;

  // Check if any filters are active
  const hasActiveFilters = activeFilterCount > 0;

  // Memoized total products count (estimate based on category counts)
  const totalProductsCount = useMemo(() => {
    return Object.values(categoryCounts).reduce((sum, count) => sum + count, 0);
  }, [categoryCounts]);

  // Quick price filter check
  const isQuickPriceActive = (filter) => {
    return priceRange[0] === filter.min && priceRange[1] === filter.max;
  };

  const handleQuickPriceFilter = (filter) => {
    if (isQuickPriceActive(filter)) {
      setPriceRange([0, 1000]);
    } else {
      setPriceRange([filter.min, filter.max]);
    }
  };

  // Render Filter Sidebar - using a function instead of inline component to prevent focus loss
  const renderFilterSidebar = (mobile = false) => (
    <div className="flex flex-col h-full">
      {/* Filter Container */}
      <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col ${mobile ? '' : 'max-h-[calc(100vh-120px)]'}`}>
        {/* Filter Header */}
        <div className="p-4 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1a4d2e] to-[#2d6b3f] flex items-center justify-center">
                <Filter className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-[#2d2d2d]">Filters</h3>
                <p className="text-xs text-gray-500">
                  {products.length} of {totalProductsCount || products.length} products
                </p>
              </div>
            </div>
            {activeFilterCount > 0 && (
              <Badge className="bg-[#f5a623] text-white text-xs h-6 px-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {activeFilterCount}
              </Badge>
            )}
          </div>
          
          {/* Quick Reset */}
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="w-full mt-3 text-[#666666] hover:text-red-500 hover:bg-red-50 text-xs h-8 gap-2"
            >
              <RotateCcw className="w-3 h-3" />
              Reset All Filters
            </Button>
          )}
        </div>

        {/* Scrollable Filter Content */}
        <div className={`${mobile ? 'flex-1 overflow-y-auto' : 'flex-1 overflow-y-auto'} custom-scrollbar`}>
          <Accordion type="multiple" defaultValue={['search', 'categories', 'price']} className="px-4">
            
            {/* Search Section */}
            <AccordionItem value="search" className={`border-b border-gray-100 ${searchQuery ? 'bg-[#1a4d2e]/5 rounded-xl mx-1' : ''}`}>
              <AccordionTrigger className="py-3 hover:no-underline">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${searchQuery ? 'bg-[#1a4d2e] text-white' : 'bg-gray-100 text-[#1a4d2e]'}`}>
                    <Search className="w-4 h-4" />
                  </div>
                  <span className={`font-semibold text-sm ${searchQuery ? 'text-[#1a4d2e]' : 'text-[#2d2d2d]'}`}>Search</span>
                  {searchQuery && (
                    <Badge className="ml-auto mr-2 h-5 px-2 text-xs bg-[#1a4d2e] text-white animate-pulse">
                      Active
                    </Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <div className="space-y-3">
                  {/* Search Input with Button */}
                  <form onSubmit={handleSearchSubmit} className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        onKeyDown={handleSearchKeyDown}
                        placeholder="Search products..."
                        className="w-full pl-10 pr-10 h-11 border-gray-200 rounded-xl focus:border-[#1a4d2e] focus:ring-2 focus:ring-[#1a4d2e]/20 transition-all bg-gray-50"
                      />
                      {searchInput && (
                        <button
                          type="button"
                          onClick={() => setSearchInput('')}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition-colors p-1 rounded-full hover:bg-red-50"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <Button
                      type="submit"
                      className="h-11 px-4 bg-[#1a4d2e] hover:bg-[#143d24] text-white rounded-xl transition-all hover:scale-105 active:scale-95"
                    >
                      <Search className="w-4 h-4" />
                    </Button>
                  </form>
                  
                  {/* Hint text */}
                  <p className="text-xs text-gray-400 text-center">Press Enter or click the button to search</p>
                  
                  {/* Active Search Display */}
                  {searchQuery && (
                    <div className="flex items-center gap-2 p-2.5 bg-[#1a4d2e]/5 rounded-lg border border-[#1a4d2e]/20">
                      <Check className="w-4 h-4 text-[#1a4d2e]" />
                      <span className="text-sm text-[#2d2d2d] flex-1">
                        Searching: <span className="font-semibold text-[#1a4d2e]">"{searchQuery}"</span>
                      </span>
                      <button
                        type="button"
                        onClick={clearSearch}
                        className="text-xs text-[#666666] hover:text-red-500 underline"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                  
                  {/* Quick Search Suggestions */}
                  {!searchQuery && (
                    <div>
                      <p className="text-xs text-gray-500 mb-2">Quick search:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {['Chair', 'Sofa', 'Table', 'Modern', 'Wood'].map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => { setSearchInput(term); setSearchQuery(term); }}
                            className="px-2.5 py-1 text-xs bg-gray-100 hover:bg-[#1a4d2e] hover:text-white text-[#666666] rounded-full transition-colors"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Categories Section */}
            <AccordionItem value="categories" className={`border-b border-gray-100 ${selectedCategory !== 'All Products' ? 'bg-[#1a4d2e]/5 rounded-xl mx-1' : ''}`}>
              <AccordionTrigger className="py-3 hover:no-underline">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${selectedCategory !== 'All Products' ? 'bg-[#1a4d2e] text-white' : 'bg-gray-100 text-[#1a4d2e]'}`}>
                    <Grid3X3 className="w-4 h-4" />
                  </div>
                  <span className={`font-semibold text-sm ${selectedCategory !== 'All Products' ? 'text-[#1a4d2e]' : 'text-[#2d2d2d]'}`}>Categories</span>
                  {selectedCategory !== 'All Products' && (
                    <Badge className="ml-auto mr-2 h-5 px-2 text-xs bg-[#1a4d2e] text-white">
                      {selectedCategory}
                    </Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((category) => (
                    <TooltipProvider key={category.value}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => setSelectedCategory(category.value)}
                            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-left transition-all duration-200 ${
                              selectedCategory === category.value
                                ? 'bg-gradient-to-r from-[#1a4d2e] to-[#2d6b3f] text-white shadow-lg shadow-[#1a4d2e]/30 scale-[1.02] ring-2 ring-[#1a4d2e]/20'
                                : 'bg-gray-50 text-[#666666] hover:bg-gray-100 hover:text-[#2d2d2d] hover:scale-[1.01]'
                            }`}
                          >
                            <span className={`text-base transition-transform ${selectedCategory === category.value ? 'scale-110' : ''}`}>{category.icon}</span>
                            <span className="text-xs font-medium truncate">{category.name}</span>
                            {selectedCategory === category.value && (
                              <Check className="w-3.5 h-3.5 ml-auto flex-shrink-0" />
                            )}
                            {selectedCategory !== category.value && category.value !== 'All Products' && categoryCounts[category.value] !== undefined && (
                              <span className="ml-auto text-xs px-1.5 py-0.5 rounded-full bg-gray-200/50 text-gray-500">
                                {categoryCounts[category.value] || 0}
                              </span>
                            )}
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{category.name} ({categoryCounts[category.value] || 0} items)</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Collections Section */}
            <AccordionItem value="collections" className={`border-b border-gray-100 ${selectedCollection !== 'All' ? 'bg-purple-50 rounded-xl mx-1' : ''}`}>
              <AccordionTrigger className="py-3 hover:no-underline">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${selectedCollection !== 'All' ? 'bg-purple-500 text-white' : 'bg-gray-100 text-[#1a4d2e]'}`}>
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className={`font-semibold text-sm ${selectedCollection !== 'All' ? 'text-purple-700' : 'text-[#2d2d2d]'}`}>Collections</span>
                  {selectedCollection !== 'All' && (
                    <Badge className="ml-auto mr-2 h-5 px-2 text-xs bg-purple-500 text-white">
                      {selectedCollection}
                    </Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <div className="space-y-1">
                  {collections.map((collection) => (
                    <button
                      key={collection.value}
                      onClick={() => setSelectedCollection(collection.value)}
                      className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl transition-all duration-200 ${
                        selectedCollection === collection.value
                          ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/30 scale-[1.02] ring-2 ring-purple-500/20'
                          : 'hover:bg-gray-100 text-[#666666] hover:text-[#2d2d2d] hover:scale-[1.01]'
                      }`}
                    >
                      <span className={`text-base transition-transform ${selectedCollection === collection.value ? 'scale-110' : ''}`}>{collection.icon}</span>
                      <span className="text-sm font-medium">{collection.name}</span>
                      {selectedCollection === collection.value && (
                        <Check className="w-4 h-4 ml-auto" />
                      )}
                    </button>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Price Range Section */}
            <AccordionItem value="price" className={`border-b border-gray-100 ${(priceRange[0] > 0 || priceRange[1] < 1000) ? 'bg-[#f5a623]/5 rounded-xl mx-1' : ''}`}>
              <AccordionTrigger className="py-3 hover:no-underline">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${(priceRange[0] > 0 || priceRange[1] < 1000) ? 'bg-[#f5a623] text-white' : 'bg-gray-100 text-[#1a4d2e]'}`}>
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <span className={`font-semibold text-sm ${(priceRange[0] > 0 || priceRange[1] < 1000) ? 'text-[#f5a623]' : 'text-[#2d2d2d]'}`}>Price Range</span>
                  {(priceRange[0] > 0 || priceRange[1] < 1000) && (
                    <Badge className="ml-auto mr-2 h-5 px-2 text-xs bg-[#f5a623] text-white">
                      ${priceRange[0]}-${priceRange[1]}
                    </Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                {/* Quick Price Buttons */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {quickPriceFilters.map((filter, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuickPriceFilter(filter)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                        isQuickPriceActive(filter)
                          ? 'bg-gradient-to-r from-[#f5a623] to-[#ffc107] text-white shadow-md shadow-[#f5a623]/30 scale-105 ring-2 ring-[#f5a623]/20'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-[1.02]'
                      }`}
                    >
                      {isQuickPriceActive(filter) && <span className="mr-1">✓</span>}
                      {filter.label}
                    </button>
                  ))}
                </div>

                {/* Price Slider */}
                <div className="px-1">
                  <div className="flex items-center justify-between mb-3">
                    <div className="px-3 py-1.5 bg-gray-100 rounded-lg">
                      <span className="text-sm font-bold text-[#2d2d2d]">${priceRange[0]}</span>
                    </div>
                    <div className="flex-1 mx-3 h-px bg-gray-200"></div>
                    <div className="px-3 py-1.5 bg-gray-100 rounded-lg">
                      <span className="text-sm font-bold text-[#2d2d2d]">${priceRange[1]}</span>
                    </div>
                  </div>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    min={0}
                    max={1000}
                    step={10}
                    className="w-full"
                  />
                  <div className="flex items-center gap-2 mt-4">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                      <Input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        placeholder="Min"
                        className="h-9 pl-7 text-center text-sm rounded-xl"
                        min={0}
                        max={priceRange[1]}
                      />
                    </div>
                    <span className="text-gray-400 text-sm font-medium">to</span>
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                      <Input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        placeholder="Max"
                        className="h-9 pl-7 text-center text-sm rounded-xl"
                        min={priceRange[0]}
                        max={1000}
                      />
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Rating Section */}
            <AccordionItem value="rating" className={`border-b border-gray-100 ${minRating > 0 ? 'bg-[#f5a623]/5 rounded-xl mx-1' : ''}`}>
              <AccordionTrigger className="py-3 hover:no-underline">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${minRating > 0 ? 'bg-[#f5a623] text-white' : 'bg-gray-100 text-[#1a4d2e]'}`}>
                    <Star className={`w-4 h-4 ${minRating > 0 ? 'fill-white' : ''}`} />
                  </div>
                  <span className={`font-semibold text-sm ${minRating > 0 ? 'text-[#f5a623]' : 'text-[#2d2d2d]'}`}>Rating</span>
                  {minRating > 0 && (
                    <Badge className="ml-auto mr-2 h-5 px-2 text-xs bg-[#f5a623] text-white flex items-center gap-1">
                      {minRating}+ <Star className="w-3 h-3 fill-white" />
                    </Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <div className="space-y-2">
                  {ratingOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setMinRating(minRating === option.value ? 0 : option.value)}
                      className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl transition-all duration-200 ${
                        minRating === option.value
                          ? 'bg-gradient-to-r from-[#f5a623] to-[#ffc107] text-white shadow-lg shadow-[#f5a623]/30 scale-[1.02] ring-2 ring-[#f5a623]/20'
                          : 'hover:bg-gray-100 border-2 border-transparent hover:scale-[1.01]'
                      }`}
                    >
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 transition-colors ${
                              i < option.value 
                                ? minRating === option.value 
                                  ? 'text-white fill-white' 
                                  : 'text-[#f5a623] fill-[#f5a623]'
                                : minRating === option.value
                                  ? 'text-white/40'
                                  : 'text-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                      <span className={`text-sm ${minRating === option.value ? 'text-white font-semibold' : 'text-[#666666]'}`}>
                        & Up
                      </span>
                      {minRating === option.value && (
                        <Check className="w-4 h-4 ml-auto text-white" />
                      )}
                    </button>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Availability Section */}
            <AccordionItem value="availability" className={`border-none ${inStockOnly ? 'bg-green-50 rounded-xl mx-1' : ''}`}>
              <AccordionTrigger className="py-3 hover:no-underline">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${inStockOnly ? 'bg-green-500 text-white' : 'bg-gray-100 text-[#1a4d2e]'}`}>
                    <Package className="w-4 h-4" />
                  </div>
                  <span className={`font-semibold text-sm ${inStockOnly ? 'text-green-700' : 'text-[#2d2d2d]'}`}>Availability</span>
                  {inStockOnly && (
                    <Badge className="ml-auto mr-2 h-5 px-2 text-xs bg-green-500 text-white flex items-center gap-1">
                      <Check className="w-3 h-3" /> In Stock
                    </Badge>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <button
                  onClick={() => setInStockOnly(!inStockOnly)}
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-200 ${
                    inStockOnly
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/30 scale-[1.02] ring-2 ring-green-500/20'
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent hover:scale-[1.01]'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                    inStockOnly ? 'bg-white/20' : 'bg-gray-200'
                  }`}>
                    {inStockOnly && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className={`w-4 h-4 ${inStockOnly ? 'text-white' : 'text-gray-400'}`} />
                    <span className={`text-sm font-medium ${inStockOnly ? 'text-white' : 'text-[#666666]'}`}>
                      Show In Stock Only
                    </span>
                  </div>
                </button>
              </AccordionContent>
            </AccordionItem>

          </Accordion>
        </div>

        {/* Footer with Apply Button (Mobile Only) */}
        {mobile && hasActiveFilters && (
          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <Button
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full bg-gradient-to-r from-[#1a4d2e] to-[#2d6b3f] hover:from-[#143d24] hover:to-[#1a4d2e] text-white h-11 rounded-xl font-medium"
            >
              View {products.length} Results
            </Button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-3">
          <nav className="flex items-center text-sm text-[#666666]">
            <Link to="/" className="hover:text-[#1a4d2e]">Home</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-[#2d2d2d] font-medium">Collections</span>
            {selectedCategory !== 'All Products' && (
              <>
                <ChevronRight className="w-4 h-4 mx-2" />
                <span className="text-[#2d2d2d] font-medium">{selectedCategory}</span>
              </>
            )}
          </nav>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#1a4d2e] to-[#2d5a3f] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h1 className="font-['Manrope'] text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {selectedCategory !== 'All Products' ? selectedCategory : 'All Collections'}
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            Discover our curated collection of premium furniture designed to transform your living space
          </p>
        </div>
      </div>

      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Mobile Filter Button */}
          <div className="lg:hidden mb-6 flex items-center justify-between">
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <Badge className="bg-[#f5a623] text-white text-xs h-5 min-w-5 px-1.5 flex items-center justify-center rounded-full ml-1">
                      {activeFilterCount}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[340px] p-0 flex flex-col">
                <SheetHeader className="px-4 py-4 border-b bg-white">
                  <div className="flex items-center justify-between">
                    <SheetTitle className="text-left flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1a4d2e] to-[#2d6b3f] flex items-center justify-center">
                        <Filter className="w-4 h-4 text-white" />
                      </div>
                      Filter Products
                    </SheetTitle>
                    {activeFilterCount > 0 && (
                      <Badge className="bg-[#f5a623] text-white">
                        {activeFilterCount} active
                      </Badge>
                    )}
                  </div>
                </SheetHeader>
                <div className="flex-1 overflow-y-auto">
                  {renderFilterSidebar(true)}
                </div>
              </SheetContent>
            </Sheet>

            <div className="flex items-center gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price_asc">Price: Low to High</SelectItem>
                  <SelectItem value="price_desc">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-6 lg:gap-8 items-start">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-80 flex-shrink-0 sticky top-[88px] self-start z-40 max-h-[calc(100vh-100px)]">
              {renderFilterSidebar(false)}
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Desktop Header */}
              <div className="hidden lg:flex items-center justify-between mb-6">
                <p className="text-[#666666]">
                  Showing <span className="font-semibold text-[#2d2d2d]">{products.length}</span> products
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 border rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded ${viewMode === 'grid' ? 'bg-[#1a4d2e] text-white' : 'text-[#666666]'}`}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded ${viewMode === 'list' ? 'bg-[#1a4d2e] text-white' : 'text-[#666666]'}`}
                    >
                      <LayoutList className="w-4 h-4" />
                    </button>
                  </div>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest</SelectItem>
                      <SelectItem value="price_asc">Price: Low to High</SelectItem>
                      <SelectItem value="price_desc">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Top Rated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Active Filters */}
              {hasActiveFilters && (
                <div className="flex flex-wrap gap-2 mb-6 p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-500 mr-2 flex items-center">Active Filters:</span>
                  {searchQuery && (
                    <Badge 
                      variant="secondary" 
                      className="flex items-center gap-1.5 bg-[#f5a623]/10 text-[#f5a623] border border-[#f5a623]/20 cursor-pointer hover:bg-[#f5a623]/20 transition-colors"
                      onClick={() => { setSearchInput(''); setSearchQuery(''); }}
                    >
                      <Search className="w-3 h-3" />
                      "{searchQuery}"
                      <X className="w-3 h-3 ml-0.5" />
                    </Badge>
                  )}
                  {selectedCategory !== 'All Products' && (
                    <Badge 
                      variant="secondary" 
                      className="flex items-center gap-1.5 bg-[#1a4d2e]/10 text-[#1a4d2e] border border-[#1a4d2e]/20 cursor-pointer hover:bg-[#1a4d2e]/20 transition-colors"
                      onClick={() => setSelectedCategory('All Products')}
                    >
                      Category: {selectedCategory}
                      <X className="w-3 h-3 ml-0.5" />
                    </Badge>
                  )}
                  {selectedCollection !== 'All' && (
                    <Badge 
                      variant="secondary" 
                      className="flex items-center gap-1.5 bg-[#1a4d2e]/10 text-[#1a4d2e] border border-[#1a4d2e]/20 cursor-pointer hover:bg-[#1a4d2e]/20 transition-colors"
                      onClick={() => setSelectedCollection('All')}
                    >
                      Collection: {selectedCollection}
                      <X className="w-3 h-3 ml-0.5" />
                    </Badge>
                  )}
                  {(priceRange[0] > 0 || priceRange[1] < 1000) && (
                    <Badge 
                      variant="secondary" 
                      className="flex items-center gap-1.5 bg-[#1a4d2e]/10 text-[#1a4d2e] border border-[#1a4d2e]/20 cursor-pointer hover:bg-[#1a4d2e]/20 transition-colors"
                      onClick={() => setPriceRange([0, 1000])}
                    >
                      ${priceRange[0]} - ${priceRange[1]}
                      <X className="w-3 h-3 ml-0.5" />
                    </Badge>
                  )}
                  {minRating > 0 && (
                    <Badge 
                      variant="secondary" 
                      className="flex items-center gap-1.5 bg-[#1a4d2e]/10 text-[#1a4d2e] border border-[#1a4d2e]/20 cursor-pointer hover:bg-[#1a4d2e]/20 transition-colors"
                      onClick={() => setMinRating(0)}
                    >
                      <Star className="w-3 h-3 fill-current" />
                      {minRating}+ Stars
                      <X className="w-3 h-3 ml-0.5" />
                    </Badge>
                  )}
                  {inStockOnly && (
                    <Badge 
                      variant="secondary" 
                      className="flex items-center gap-1.5 bg-[#1a4d2e]/10 text-[#1a4d2e] border border-[#1a4d2e]/20 cursor-pointer hover:bg-[#1a4d2e]/20 transition-colors"
                      onClick={() => setInStockOnly(false)}
                    >
                      <Package className="w-3 h-3" />
                      In Stock
                      <X className="w-3 h-3 ml-0.5" />
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="text-red-500 hover:text-red-600 hover:bg-red-50 h-6 px-2 ml-auto"
                  >
                    Clear All
                  </Button>
                </div>
              )}

              {/* Loading State */}
              {loading ? (
                <div className="flex items-center justify-center py-16">
                  <div className="w-12 h-12 border-4 border-[#1a4d2e] border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-xl text-[#666666] mb-4">No products found</p>
                  <Button onClick={clearFilters} className="bg-[#1a4d2e] text-white">
                    Clear Filters
                  </Button>
                </div>
              ) : (
                <div className={`grid gap-4 md:gap-6 ${
                  viewMode === 'grid' 
                    ? 'grid-cols-2 md:grid-cols-3' 
                    : 'grid-cols-1'
                }`}>
                  {products.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      className={`group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${
                        viewMode === 'list' ? 'flex' : ''
                      }`}
                    >
                      {/* Image */}
                      <div className={`relative overflow-hidden ${
                        viewMode === 'list' ? 'w-48 flex-shrink-0' : 'aspect-square'
                      }`}>
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {product.discount > 0 && (
                          <Badge className="absolute top-3 left-3 bg-[#1a4d2e] text-white">
                            {product.discount}% OFF
                          </Badge>
                        )}
                        
                        {/* Quick Actions */}
                        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={(e) => handleToggleWishlist(product, e)}
                            className={`p-2 rounded-full shadow-md transition-colors ${
                              isInWishlist(product.id) 
                                ? 'bg-red-500 text-white' 
                                : 'bg-white text-[#2d2d2d] hover:bg-[#1a4d2e] hover:text-white'
                            }`}
                          >
                            <Heart className="w-4 h-4" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
                          </button>
                          <button
                            onClick={(e) => handleAddToCart(product, e)}
                            className="p-2 bg-white rounded-full shadow-md text-[#2d2d2d] hover:bg-[#1a4d2e] hover:text-white transition-colors"
                          >
                            <ShoppingBag className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Info */}
                      <div className={`p-4 ${viewMode === 'list' ? 'flex-1 flex flex-col justify-center' : ''}`}>
                        <p className="text-xs text-[#666666] uppercase tracking-wide mb-1">
                          {product.category}
                        </p>
                        <h3 className="font-semibold text-[#2d2d2d] line-clamp-1 group-hover:text-[#1a4d2e] transition-colors">
                          {product.name}
                        </h3>
                        
                        {viewMode === 'list' && (
                          <p className="text-[#666666] text-sm mt-2 line-clamp-2">
                            {product.description}
                          </p>
                        )}

                        <div className="flex items-center gap-1 mt-2">
                          <Star className="w-4 h-4 text-[#f5a623] fill-[#f5a623]" />
                          <span className="text-sm font-medium text-[#2d2d2d]">{product.rating}</span>
                          <span className="text-xs text-[#666666]">({product.review_count || 0})</span>
                        </div>

                        <div className="flex items-center gap-2 mt-2">
                          <span className="font-bold text-[#2d2d2d]">${product.price.toFixed(2)}</span>
                          {product.original_price > product.price && (
                            <span className="text-sm text-[#666666] line-through">
                              ${product.original_price.toFixed(2)}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CollectionsPage;
