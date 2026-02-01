import React from 'react';
import { ArrowRight, Sofa, Lamp, BedDouble, UtensilsCrossed, Armchair, BookOpen } from 'lucide-react';
import { Button } from './ui/button';

const collections = [
  {
    id: 'living-room',
    name: 'Living Room',
    description: 'Comfortable sofas, coffee tables, and accent pieces for your living space',
    itemCount: 156,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop',
    icon: Sofa,
    color: '#1a4d2e',
    featured: true,
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    description: 'Beds, nightstands, dressers, and cozy bedroom essentials',
    itemCount: 98,
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&h=400&fit=crop',
    icon: BedDouble,
    color: '#8B5CF6',
    featured: false,
  },
  {
    id: 'lighting',
    name: 'Lighting',
    description: 'Floor lamps, table lamps, pendants, and ambient lighting',
    itemCount: 73,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=400&fit=crop',
    icon: Lamp,
    color: '#f5a623',
    featured: false,
  },
  {
    id: 'dining',
    name: 'Dining Room',
    description: 'Dining tables, chairs, buffets, and bar furniture',
    itemCount: 64,
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=400&fit=crop',
    icon: UtensilsCrossed,
    color: '#EC4899',
    featured: false,
  },
  {
    id: 'office',
    name: 'Home Office',
    description: 'Desks, ergonomic chairs, bookcases, and storage solutions',
    itemCount: 82,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&h=400&fit=crop',
    icon: BookOpen,
    color: '#06B6D4',
    featured: false,
  },
  {
    id: 'accent',
    name: 'Accent Furniture',
    description: 'Statement pieces, ottomans, benches, and decorative items',
    itemCount: 45,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop',
    icon: Armchair,
    color: '#EF4444',
    featured: false,
  },
];

const CollectionCard = ({ collection, index }) => {
  const Icon = collection.icon;
  
  return (
    <div 
      className={`group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer ${
        collection.featured ? 'md:col-span-2 md:row-span-2' : ''
      }`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={collection.image} 
          alt={collection.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>
      
      {/* Content */}
      <div className={`relative h-full flex flex-col justify-end p-4 md:p-6 ${
        collection.featured ? 'min-h-[280px] md:min-h-[400px]' : 'min-h-[200px] md:min-h-[220px]'
      }`}>
        {/* Icon Badge */}
        <div 
          className="absolute top-3 md:top-4 right-3 md:right-4 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: collection.color }}
        >
          <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        
        {/* Text Content */}
        <div className="space-y-1 md:space-y-2">
          <span className="inline-block px-2.5 py-0.5 md:px-3 md:py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-[10px] md:text-xs font-medium">
            {collection.itemCount} Products
          </span>
          <h3 className={`font-['Manrope'] font-bold text-white ${
            collection.featured ? 'text-xl md:text-3xl' : 'text-lg md:text-xl'
          }`}>
            {collection.name}
          </h3>
          <p className={`text-white/80 line-clamp-2 ${
            collection.featured ? 'text-sm md:text-base' : 'text-xs md:text-sm'
          }`}>
            {collection.description}
          </p>
        </div>
        
        {/* Explore Button */}
        <div className="mt-3 md:mt-4">
          <Button 
            variant="ghost" 
            className="p-0 h-auto text-white hover:text-[#f5a623] hover:bg-transparent group/btn"
          >
            <span className="text-xs md:text-sm font-semibold">Explore Collection</span>
            <ArrowRight className="ml-1.5 md:ml-2 w-3.5 h-3.5 md:w-4 md:h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </Button>
        </div>
      </div>
      
      {/* Hover Border Effect */}
      <div 
        className="absolute inset-0 border-2 border-transparent rounded-2xl transition-colors duration-300 group-hover:border-white/30 pointer-events-none"
      />
    </div>
  );
};

const ProductCollections = () => {
  return (
    <section className="py-10 md:py-16 lg:py-20 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-6 mb-8 md:mb-12">
          <div>
            <span className="text-[#1a4d2e] text-xs md:text-sm font-semibold uppercase tracking-wider">
              Browse by Category
            </span>
            <h2 className="font-['Manrope'] text-2xl md:text-3xl lg:text-4xl font-bold text-[#2d2d2d] mt-2">
              Shop Our Collections
            </h2>
            <p className="text-[#666666] text-sm md:text-base mt-2 max-w-xl">
              Discover curated furniture collections designed to transform every room in your home into a stylish sanctuary
            </p>
          </div>
          <Button 
            variant="outline" 
            className="self-start md:self-auto border-[#1a4d2e] text-[#1a4d2e] hover:bg-[#1a4d2e] hover:text-white text-xs md:text-sm px-4 md:px-6 py-2 md:py-2.5 rounded-full"
          >
            View All Collections
            <ArrowRight className="ml-1.5 md:ml-2 w-3.5 h-3.5 md:w-4 md:h-4" />
          </Button>
        </div>
        
        {/* Collections Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
          {collections.map((collection, index) => (
            <CollectionCard 
              key={collection.id} 
              collection={collection} 
              index={index}
            />
          ))}
        </div>
        
        {/* Bottom Stats Bar */}
        <div className="mt-8 md:mt-12 bg-white rounded-2xl p-4 md:p-6 lg:p-8 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            <div className="text-center">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#1a4d2e]">500+</div>
              <div className="text-[#666666] text-xs md:text-sm mt-1">Products Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#1a4d2e]">6</div>
              <div className="text-[#666666] text-xs md:text-sm mt-1">Curated Collections</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#1a4d2e]">50+</div>
              <div className="text-[#666666] text-xs md:text-sm mt-1">Top Brands</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#1a4d2e]">24/7</div>
              <div className="text-[#666666] text-xs md:text-sm mt-1">Customer Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCollections;
