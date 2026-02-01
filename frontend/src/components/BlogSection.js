import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

const BlogSection = () => {
  const blogs = [
    {
      id: 1,
      title: "Furniture Trends 2024: What's Hot and What's Not",
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
      date: '15 April 2024',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'The Ultimate Guide to Choosing the Perfect Sofa',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
      date: '14 April 2024',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'Choosing the Right Dining Table for Your Lifestyle',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
      date: '12 April 2024',
      image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=400&fit=crop'
    }
  ];

  return (
    <section className="py-10 md:py-16 lg:py-20 bg-[#f5f5f5]" data-testid="blog-section">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 md:mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 md:mb-4">
              <div className="w-6 md:w-8 h-0.5 bg-[#f5a623]"></div>
              <span className="text-[#1a4d2e] font-medium text-xs md:text-sm tracking-wide">News & Blogs</span>
            </div>
            <h2 className="font-['Manrope'] text-2xl sm:text-3xl md:text-4xl font-bold text-[#2d2d2d]">
              Our Latest<br />
              <span className="text-[#1a4d2e]">News & Blogs</span>
            </h2>
          </div>
          <Button 
            className="bg-[#1a4d2e] hover:bg-[#143d24] text-white rounded-full px-5 md:px-6 py-4 md:py-5 text-xs md:text-sm font-medium w-fit shadow-lg hover:shadow-xl transition-all"
            data-testid="view-all-blogs-btn"
          >
            View All Blogs
          </Button>
        </div>
        
        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {blogs.map((blog) => (
            <article 
              key={blog.id}
              className="bg-white rounded-xl md:rounded-2xl overflow-hidden group hover:shadow-xl transition-all duration-300 shadow-sm"
              data-testid={`blog-card-${blog.id}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={blog.image} 
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 bg-[#f5a623] text-white px-3 md:px-4 py-0.5 md:py-1 rounded-full text-xs md:text-sm font-medium">
                  {blog.date}
                </div>
              </div>
              <div className="p-4 md:p-5 lg:p-6">
                <h3 className="font-['Manrope'] font-semibold text-[#2d2d2d] text-sm md:text-base lg:text-lg leading-snug group-hover:text-[#1a4d2e] transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                <p className="text-[#666666] text-xs md:text-sm mt-2 md:mt-3 leading-relaxed line-clamp-2">
                  {blog.excerpt}
                </p>
                <a 
                  href={`#blog-${blog.id}`}
                  className="mt-3 md:mt-4 text-[#1a4d2e] font-medium inline-flex items-center gap-1.5 md:gap-2 hover:gap-2 md:hover:gap-3 transition-all text-xs md:text-sm"
                >
                  Read More
                  <ArrowRight size={12} className="md:w-3.5 md:h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
