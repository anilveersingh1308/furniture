import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Calendar, User, Clock, Search, ArrowRight, Eye, TrendingUp, Filter, X, Tag } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const BlogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedTag, setSelectedTag] = useState(searchParams.get('tag') || '');
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { id: 'all', name: 'All Posts', count: 6 },
    { id: 'design', name: 'Interior Design', count: 1 },
    { id: 'tips', name: 'Furniture Tips', count: 2 },
    { id: 'trends', name: 'Trends', count: 2 },
    { id: 'diy', name: 'DIY Projects', count: 1 },
  ];

  const popularTags = [
    'Sofa', 'Living Room', 'Bedroom', 'Sustainability', 'Small Space',
    'DIY', 'Trends', 'Interior Design', 'Organization', 'Sleep'
  ];

  const blogPosts = [
    {
      id: 1,
      title: '10 Tips for Choosing the Perfect Sofa for Your Living Room',
      excerpt: 'Finding the right sofa can be overwhelming. Here are 10 essential tips to help you make the perfect choice for your space, from measuring to materials.',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=500&fit=crop',
      category: 'tips',
      categoryName: 'Furniture Tips',
      author: 'Sarah Johnson',
      authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      date: '2026-01-15',
      readTime: '8 min read',
      views: 12453,
      featured: true,
      tags: ['Sofa', 'Living Room', 'Furniture Guide'],
    },
    {
      id: 2,
      title: '2026 Interior Design Trends You Need to Know',
      excerpt: 'Discover the hottest interior design trends shaping homes this year, from sustainable materials to bold colors and curved furniture.',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=500&fit=crop',
      category: 'trends',
      categoryName: 'Trends',
      author: 'Michael Chen',
      authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      date: '2026-01-10',
      readTime: '7 min read',
      views: 9872,
      featured: true,
      tags: ['Trends', '2026', 'Interior Design'],
    },
    {
      id: 3,
      title: 'How to Create a Cozy Bedroom Retreat',
      excerpt: 'Transform your bedroom into a peaceful sanctuary with these simple design tips and furniture recommendations for better sleep.',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&h=500&fit=crop',
      category: 'design',
      categoryName: 'Interior Design',
      author: 'Emily Davis',
      authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      date: '2026-01-05',
      readTime: '6 min read',
      views: 7654,
      tags: ['Bedroom', 'Relaxation', 'Sleep'],
    },
    {
      id: 4,
      title: "DIY Furniture Restoration: A Beginner's Guide",
      excerpt: 'Learn the basics of furniture restoration and give new life to your old pieces with these step-by-step instructions and pro tips.',
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=800&h=500&fit=crop',
      category: 'diy',
      categoryName: 'DIY Projects',
      author: 'David Wilson',
      authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      date: '2026-01-01',
      readTime: '10 min read',
      views: 5432,
      tags: ['DIY', 'Restoration', 'Upcycling'],
    },
    {
      id: 5,
      title: 'Small Space Solutions: Maximizing Your Apartment',
      excerpt: "Living in a small space doesn't mean sacrificing style. Discover furniture solutions that work beautifully for compact homes.",
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=500&fit=crop',
      category: 'tips',
      categoryName: 'Furniture Tips',
      author: 'Sarah Johnson',
      authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      date: '2025-12-28',
      readTime: '5 min read',
      views: 8234,
      tags: ['Small Space', 'Apartment', 'Organization'],
    },
    {
      id: 6,
      title: 'Sustainable Furniture: Making Eco-Friendly Choices',
      excerpt: 'Learn about sustainable furniture options and how to make environmentally conscious decisions that benefit both your home and the planet.',
      image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&h=500&fit=crop',
      category: 'trends',
      categoryName: 'Trends',
      author: 'Emily Davis',
      authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      date: '2025-12-20',
      readTime: '8 min read',
      views: 6123,
      tags: ['Sustainability', 'Eco-Friendly', 'Green Living'],
    },
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesTag = !selectedTag || post.tags?.some(tag => tag.toLowerCase() === selectedTag.toLowerCase());
    return matchesSearch && matchesCategory && matchesTag;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedTag('');
    setSearchParams({});
  };

  const handleTagClick = (tag) => {
    setSelectedTag(tag);
    setSearchParams({ tag });
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId !== 'all') {
      setSearchParams({ category: categoryId });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1a4d2e] via-[#1a4d2e] to-[#143d24] text-white py-16 md:py-24">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm mb-6">
              <TrendingUp className="w-4 h-4" />
              Design Inspiration & Tips
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-['Manrope']">
              The ShopEmore Blog
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-8">
              Discover inspiration, expert tips, and the latest trends for your home
            </p>
            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full bg-white text-gray-900 border-0 shadow-lg"
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#f5f5f5] to-transparent"></div>
      </section>

      {/* Featured Posts */}
      {!searchQuery && selectedCategory === 'all' && !selectedTag && (
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d2d] font-['Manrope']">
                Featured Articles
              </h2>
              <span className="hidden sm:block text-sm text-gray-500">Editor's picks</span>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredPosts.map((post) => (
                <Link 
                  key={post.id} 
                  to={`/blog/${post.id}`}
                  className="group relative rounded-2xl overflow-hidden h-[300px] md:h-[400px] shadow-lg"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <span className="inline-block bg-[#f5a623] text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                      {post.categoryName}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-[#f5a623] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-white/80 text-sm mb-3 line-clamp-2 hidden md:block">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-white/80">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {post.views.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories & Posts */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-72 flex-shrink-0">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden w-full flex items-center justify-between px-4 py-3 bg-white rounded-xl shadow-sm mb-4"
              >
                <span className="flex items-center gap-2 font-medium">
                  <Filter className="w-5 h-5" />
                  Filters
                </span>
                {(selectedCategory !== 'all' || selectedTag) && (
                  <span className="bg-[#1a4d2e] text-white text-xs px-2 py-1 rounded-full">Active</span>
                )}
              </button>

              <div className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                {/* Categories */}
                <div className="bg-white rounded-xl p-5 shadow-sm">
                  <h3 className="font-bold text-lg mb-4 text-[#2d2d2d]">Categories</h3>
                  <div className="space-y-1">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => handleCategoryChange(category.id)}
                        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg transition-colors ${
                          selectedCategory === category.id
                            ? 'bg-[#1a4d2e] text-white'
                            : 'hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        <span>{category.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          selectedCategory === category.id ? 'bg-white/20' : 'bg-gray-100'
                        }`}>
                          {category.count}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Popular Tags */}
                <div className="bg-white rounded-xl p-5 shadow-sm">
                  <h3 className="font-bold text-lg mb-4 text-[#2d2d2d]">Popular Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {popularTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => handleTagClick(tag)}
                        className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                          selectedTag === tag
                            ? 'bg-[#1a4d2e] text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-[#1a4d2e]/10 hover:text-[#1a4d2e]'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Newsletter Sidebar CTA */}
                <div className="bg-gradient-to-br from-[#1a4d2e] to-[#143d24] rounded-xl p-5 text-white">
                  <h3 className="font-bold text-lg mb-2">Stay Updated</h3>
                  <p className="text-white/80 text-sm mb-4">Get design tips & trends in your inbox.</p>
                  <Input
                    type="email"
                    placeholder="Your email"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60 mb-3"
                  />
                  <Button className="w-full bg-[#f5a623] hover:bg-[#e09612] text-white">
                    Subscribe
                  </Button>
                </div>
              </div>
            </aside>

            {/* Posts Grid */}
            <div className="flex-1">
              {/* Active Filters */}
              {(searchQuery || selectedCategory !== 'all' || selectedTag) && (
                <div className="flex flex-wrap items-center gap-2 mb-6 p-4 bg-white rounded-xl">
                  <span className="text-sm text-gray-600">Active filters:</span>
                  {searchQuery && (
                    <span className="flex items-center gap-1 px-3 py-1 bg-[#1a4d2e]/10 text-[#1a4d2e] rounded-full text-sm">
                      Search: "{searchQuery}"
                      <button onClick={() => setSearchQuery('')} className="hover:text-red-500">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {selectedCategory !== 'all' && (
                    <span className="flex items-center gap-1 px-3 py-1 bg-[#1a4d2e]/10 text-[#1a4d2e] rounded-full text-sm">
                      {categories.find(c => c.id === selectedCategory)?.name}
                      <button onClick={() => handleCategoryChange('all')} className="hover:text-red-500">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {selectedTag && (
                    <span className="flex items-center gap-1 px-3 py-1 bg-[#f5a623]/10 text-[#f5a623] rounded-full text-sm">
                      <Tag className="w-3 h-3" />
                      {selectedTag}
                      <button onClick={() => setSelectedTag('')} className="hover:text-red-500">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  <button
                    onClick={clearFilters}
                    className="text-sm text-gray-500 hover:text-red-500 ml-auto"
                  >
                    Clear all
                  </button>
                </div>
              )}

              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#2d2d2d] font-['Manrope']">
                  {selectedCategory === 'all' ? 'All Articles' : categories.find(c => c.id === selectedCategory)?.name}
                  {selectedTag && ` tagged "${selectedTag}"`}
                </h2>
                <span className="text-gray-600">{filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''}</span>
              </div>

              {filteredPosts.length === 0 ? (
                <div className="bg-white rounded-xl p-12 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#2d2d2d] mb-2">No articles found</h3>
                  <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria.</p>
                  <Button 
                    onClick={clearFilters}
                    className="bg-[#1a4d2e] hover:bg-[#143d24]"
                  >
                    Clear Filters
                  </Button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredPosts.map((post) => (
                    <Link 
                      key={post.id} 
                      to={`/blog/${post.id}`}
                      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-4 left-4 bg-[#1a4d2e] text-white text-xs font-semibold px-3 py-1 rounded-full">
                          {post.categoryName}
                        </span>
                        {post.featured && (
                          <span className="absolute top-4 right-4 bg-[#f5a623] text-white text-xs font-semibold px-3 py-1 rounded-full">
                            Featured
                          </span>
                        )}
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-lg mb-2 text-[#2d2d2d] group-hover:text-[#1a4d2e] transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img
                              src={post.authorImage}
                              alt={post.author}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <div className="text-sm">
                              <p className="text-[#2d2d2d] font-medium">{post.author}</p>
                              <p className="text-gray-500 text-xs">
                                {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {post.readTime}
                            </span>
                          </div>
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

      {/* Newsletter CTA */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-[#1a4d2e] to-[#143d24]">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-['Manrope']">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Get the latest articles, design tips, and exclusive offers delivered to your inbox weekly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-white border-0"
            />
            <Button className="bg-[#f5a623] hover:bg-[#e09612] text-white">
              Subscribe
            </Button>
          </div>
          <p className="text-white/60 text-sm mt-4">
            Join 10,000+ subscribers. Unsubscribe anytime.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;
