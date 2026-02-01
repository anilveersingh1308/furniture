import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Calendar, User, Clock, ArrowLeft, Share2, Facebook, Twitter, Linkedin, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BlogPostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Blog post data (in production, this would come from API)
  const blogPosts = {
    1: {
      id: 1,
      title: '10 Tips for Choosing the Perfect Sofa for Your Living Room',
      excerpt: 'Finding the right sofa can be overwhelming. Here are 10 essential tips to help you make the perfect choice for your space.',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=600&fit=crop',
      category: 'Furniture Tips',
      author: 'Sarah Johnson',
      authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      date: '2024-01-15',
      readTime: '5 min read',
      content: `
        <p>Choosing the perfect sofa for your living room is one of the most important furniture decisions you'll make. A sofa is often the centerpiece of your living space, and it needs to be both comfortable and stylish.</p>
        
        <h2>1. Measure Your Space</h2>
        <p>Before you start shopping, measure your living room carefully. Consider not just the area where the sofa will go, but also the doorways and hallways it will need to pass through during delivery.</p>
        
        <h2>2. Consider Your Lifestyle</h2>
        <p>Think about how you'll use your sofa. Do you have kids or pets? You might want a durable, stain-resistant fabric. Do you love movie marathons? Consider a sectional with a chaise.</p>
        
        <h2>3. Choose the Right Size</h2>
        <p>Your sofa should be proportional to your room. A massive sectional can overwhelm a small space, while a loveseat might look lost in a large living room.</p>
        
        <h2>4. Test the Comfort</h2>
        <p>Always sit on a sofa before buying. Check the seat depth, back support, and cushion firmness. What feels comfortable in a showroom should feel comfortable at home.</p>
        
        <h2>5. Select the Right Frame</h2>
        <p>Look for sofas with kiln-dried hardwood frames, which are more durable than those made from particleboard or metal. The frame is the foundation of a long-lasting sofa.</p>
        
        <h2>6. Pick Quality Cushions</h2>
        <p>High-resilience foam or down-wrapped foam cushions offer the best combination of comfort and durability. Avoid sofas with cushions that are too soft, as they'll lose their shape quickly.</p>
        
        <h2>7. Consider the Fabric</h2>
        <p>Choose a fabric that suits your lifestyle. Performance fabrics are great for families, while luxe velvets work well in formal living rooms. Consider color and pattern based on your existing decor.</p>
        
        <h2>8. Think About Style</h2>
        <p>Your sofa should complement your room's aesthetic. Modern homes might suit a clean-lined contemporary sofa, while traditional spaces often look best with rolled arms and tufted backs.</p>
        
        <h2>9. Check the Details</h2>
        <p>Look at the sofa's construction details: are the seams straight? Are the legs sturdy? Do the cushions fit properly? These details indicate overall quality.</p>
        
        <h2>10. Set a Realistic Budget</h2>
        <p>A good sofa is an investment. While it's tempting to go for the cheapest option, a quality sofa will last longer and provide better comfort over time. Aim for the best quality within your budget.</p>
        
        <h2>Conclusion</h2>
        <p>Taking the time to consider these factors will help you find a sofa that you'll love for years to come. Remember, a sofa is more than just furniture—it's where life happens.</p>
      `,
    },
    2: {
      id: 2,
      title: '2024 Interior Design Trends You Need to Know',
      excerpt: 'Discover the hottest interior design trends that are shaping homes this year, from sustainable materials to bold colors.',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=600&fit=crop',
      category: 'Trends',
      author: 'Michael Chen',
      authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      date: '2024-01-10',
      readTime: '7 min read',
      content: `
        <p>As we move further into 2024, exciting new trends are emerging in interior design. From sustainable choices to bold aesthetic statements, here's what's shaping homes this year.</p>
        
        <h2>Sustainable and Eco-Friendly Materials</h2>
        <p>Sustainability continues to be a major focus in interior design. Consumers are increasingly looking for furniture made from reclaimed wood, recycled materials, and sustainably sourced fabrics.</p>
        
        <h2>Warm, Earthy Color Palettes</h2>
        <p>Cool grays are making way for warmer tones. Think terracotta, warm browns, olive greens, and rich burgundies. These colors create cozy, inviting spaces.</p>
        
        <h2>Curved Furniture</h2>
        <p>Sharp angles are out; soft curves are in. Curved sofas, rounded coffee tables, and arched doorways are adding a gentle, organic feel to modern interiors.</p>
        
        <h2>Multifunctional Spaces</h2>
        <p>With hybrid work becoming the norm, homes need to serve multiple purposes. Furniture that can transition from work to relaxation mode is in high demand.</p>
        
        <h2>Vintage and Antique Pieces</h2>
        <p>Mixing old and new creates character. Vintage furniture pieces are being incorporated into modern spaces for a unique, personal touch.</p>
        
        <h2>Conclusion</h2>
        <p>These trends reflect a broader shift toward mindful, personal, and sustainable living. The best interiors in 2024 will be those that tell a story and create meaningful spaces.</p>
      `,
    },
  };

  const post = blogPosts[id] || blogPosts[1];

  const relatedPosts = [
    {
      id: 3,
      title: 'How to Create a Cozy Bedroom Retreat',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&h=250&fit=crop',
      category: 'Interior Design',
    },
    {
      id: 4,
      title: 'DIY Furniture Restoration: A Beginner\'s Guide',
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=250&fit=crop',
      category: 'DIY Projects',
    },
  ];

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = post.title;
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`,
    };
    
    window.open(shareUrls[platform], '_blank', 'width=600,height=400');
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-[#1a4d2e]">Home</Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <Link to="/blog" className="text-gray-600 hover:text-[#1a4d2e]">Blog</Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-[#1a4d2e] truncate max-w-[200px]">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-[300px] md:h-[400px] lg:h-[500px]">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          {/* Back Button */}
          <Button 
            variant="ghost" 
            onClick={() => navigate('/blog')}
            className="mb-6 text-gray-600 hover:text-[#1a4d2e]"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>

          {/* Article Header */}
          <article className="bg-white rounded-2xl shadow-sm p-6 md:p-10">
            <span className="inline-block bg-[#1a4d2e] text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
              {post.category}
            </span>
            
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2d2d2d] mb-6 font-['Manrope']">
              {post.title}
            </h1>

            {/* Author & Meta */}
            <div className="flex flex-wrap items-center gap-4 md:gap-6 pb-6 mb-6 border-b">
              <div className="flex items-center gap-3">
                <img
                  src={post.authorImage}
                  alt={post.author}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-[#2d2d2d]">{post.author}</p>
                  <p className="text-sm text-gray-500">Author</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>
            </div>

            {/* Article Content */}
            <div 
              className="prose prose-lg max-w-none
                prose-headings:font-['Manrope'] prose-headings:text-[#2d2d2d]
                prose-h2:text-xl prose-h2:md:text-2xl prose-h2:mt-8 prose-h2:mb-4
                prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
                prose-a:text-[#1a4d2e] prose-a:hover:text-[#f5a623]"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Share */}
            <div className="mt-8 pt-6 border-t">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <span className="text-gray-600 font-medium">Share this article:</span>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => handleShare('facebook')}
                    className="w-10 h-10 rounded-full bg-[#1877f2] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                  >
                    <Facebook className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleShare('twitter')}
                    className="w-10 h-10 rounded-full bg-[#1da1f2] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                  >
                    <Twitter className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleShare('linkedin')}
                    className="w-10 h-10 rounded-full bg-[#0077b5] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                  >
                    <Linkedin className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* Related Posts */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-[#2d2d2d] mb-6 font-['Manrope']">
              Related Articles
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link 
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.id}`}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-xs text-[#1a4d2e] font-semibold">{relatedPost.category}</span>
                    <h3 className="font-bold text-[#2d2d2d] group-hover:text-[#1a4d2e] transition-colors mt-1">
                      {relatedPost.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BlogPostPage;
