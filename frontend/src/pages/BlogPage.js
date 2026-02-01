import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Calendar, User, Clock, ChevronRight, Search, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const BlogPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Posts' },
    { id: 'design', name: 'Interior Design' },
    { id: 'tips', name: 'Furniture Tips' },
    { id: 'trends', name: 'Trends' },
    { id: 'diy', name: 'DIY Projects' },
  ];

  const blogPosts = [
    {
      id: 1,
      title: '10 Tips for Choosing the Perfect Sofa for Your Living Room',
      excerpt: 'Finding the right sofa can be overwhelming. Here are 10 essential tips to help you make the perfect choice for your space.',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=500&fit=crop',
      category: 'tips',
      author: 'Sarah Johnson',
      date: '2024-01-15',
      readTime: '5 min read',
      featured: true,
    },
    {
      id: 2,
      title: '2024 Interior Design Trends You Need to Know',
      excerpt: 'Discover the hottest interior design trends that are shaping homes this year, from sustainable materials to bold colors.',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=500&fit=crop',
      category: 'trends',
      author: 'Michael Chen',
      date: '2024-01-10',
      readTime: '7 min read',
      featured: true,
    },
    {
      id: 3,
      title: 'How to Create a Cozy Bedroom Retreat',
      excerpt: 'Transform your bedroom into a peaceful sanctuary with these simple design tips and furniture recommendations.',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&h=500&fit=crop',
      category: 'design',
      author: 'Emily Davis',
      date: '2024-01-05',
      readTime: '6 min read',
    },
    {
      id: 4,
      title: 'DIY Furniture Restoration: A Beginner\'s Guide',
      excerpt: 'Learn the basics of furniture restoration and give new life to your old pieces with these step-by-step instructions.',
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=800&h=500&fit=crop',
      category: 'diy',
      author: 'David Wilson',
      date: '2024-01-01',
      readTime: '10 min read',
    },
    {
      id: 5,
      title: 'Small Space Solutions: Maximizing Your Apartment',
      excerpt: 'Living in a small space doesn\'t mean sacrificing style. Discover furniture solutions that work for compact homes.',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=500&fit=crop',
      category: 'tips',
      author: 'Sarah Johnson',
      date: '2023-12-28',
      readTime: '5 min read',
    },
    {
      id: 6,
      title: 'Sustainable Furniture: Making Eco-Friendly Choices',
      excerpt: 'Learn about sustainable furniture options and how to make environmentally conscious decisions for your home.',
      image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&h=500&fit=crop',
      category: 'trends',
      author: 'Emily Davis',
      date: '2023-12-20',
      readTime: '8 min read',
    },
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-[#1a4d2e] text-white py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-['Manrope']">
              Our Blog
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-8">
              Discover inspiration, tips, and trends for your home
            </p>
            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full bg-white text-gray-900"
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#f5f5f5] to-transparent"></div>
      </section>

      {/* Featured Posts */}
      {!searchQuery && selectedCategory === 'all' && (
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d2d] mb-8 font-['Manrope']">
              Featured Articles
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredPosts.map((post) => (
                <Link 
                  key={post.id} 
                  to={`/blog/${post.id}`}
                  className="group relative rounded-2xl overflow-hidden h-[300px] md:h-[400px]"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <span className="inline-block bg-[#f5a623] text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                      {categories.find(c => c.id === post.category)?.name}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-[#f5a623] transition-colors">
                      {post.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-white/80">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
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
            <aside className="lg:w-64 flex-shrink-0">
              <h3 className="font-bold text-lg mb-4 text-[#2d2d2d]">Categories</h3>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-[#1a4d2e] text-white'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </aside>

            {/* Posts Grid */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#2d2d2d] font-['Manrope']">
                  {selectedCategory === 'all' ? 'All Articles' : categories.find(c => c.id === selectedCategory)?.name}
                </h2>
                <span className="text-gray-600">{filteredPosts.length} articles</span>
              </div>

              {filteredPosts.length === 0 ? (
                <div className="bg-white rounded-xl p-12 text-center">
                  <p className="text-gray-600 mb-4">No articles found matching your criteria.</p>
                  <Button 
                    onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                    className="bg-[#1a4d2e]"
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
                      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-4 left-4 bg-[#1a4d2e] text-white text-xs font-semibold px-3 py-1 rounded-full">
                          {categories.find(c => c.id === post.category)?.name}
                        </span>
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-lg mb-2 text-[#2d2d2d] group-hover:text-[#1a4d2e] transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                          </div>
                          <span className="flex items-center gap-1 text-[#1a4d2e] font-medium">
                            Read More
                            <ArrowRight className="w-4 h-4" />
                          </span>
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
      <section className="py-12 md:py-16 bg-[#1a4d2e]">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-['Manrope']">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Get the latest articles, design tips, and exclusive offers delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-white"
            />
            <Button className="bg-[#f5a623] hover:bg-[#e09612] text-white">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;
