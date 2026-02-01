import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCards = () => {
  const categories = [
    {
      name: 'Chairs',
      itemCount: '1000+',
      items: ['Gaming Chair', 'Lounge Chair', 'Folding Chair', 'Dining Chair', 'Office Chair', 'Armchair', 'Bar Stool', 'Club Chair'],
      description: 'Comfortable seating solutions for every room',
      image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=500&fit=crop',
      bgColor: 'bg-white',
      link: '/collections/Chair'
    },
    {
      name: 'Sofa',
      itemCount: '700+',
      items: ['Reception Sofa', 'Sectional Sofa', 'Armless Sofa', 'Curved Sofa'],
      description: 'Luxurious comfort for your living space',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop',
      bgColor: 'bg-white',
      link: '/collections/Sofa'
    },
    {
      name: 'Lighting',
      itemCount: '450+',
      items: ['Table Lights', 'Floor Lights', 'Ceiling Lights', 'Wall Lights'],
      description: 'Illuminate your home with style',
      image: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=400&fit=crop',
      bgColor: 'bg-white',
      link: '/collections/Lighting'
    },
    {
      name: 'Tables',
      itemCount: '850+',
      items: ['Dining Table', 'Coffee Table', 'Side Table', 'Console Table', 'Extendable Table'],
      description: 'Perfect tables for dining and gathering',
      image: 'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=400&h=400&fit=crop',
      bgColor: 'bg-white',
      link: '/collections/Table'
    },
    {
      name: 'Beds',
      itemCount: '600+',
      items: ['King Bed', 'Queen Bed', 'Platform Bed', 'Storage Bed', 'Canopy Bed', 'Bunk Bed'],
      description: 'Restful sleep starts with the perfect bed',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=500&fit=crop',
      bgColor: 'bg-white',
      link: '/collections/Bed'
    },
    {
      name: 'Desks',
      itemCount: '500+',
      items: ['Office Desk', 'Standing Desk', 'Computer Desk', 'Writing Desk', 'L-Shaped Desk'],
      description: 'Productive workspaces for home and office',
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=400&fit=crop',
      bgColor: 'bg-white',
      link: '/collections/Desk'
    },
    {
      name: 'Storage',
      itemCount: '750+',
      items: ['Wardrobe', 'Bookshelf', 'Cabinet', 'Dresser', 'TV Stand', 'Shoe Rack'],
      description: 'Organize your space beautifully',
      image: 'https://images.unsplash.com/photo-1597072689227-8882273e8f6a?w=400&h=400&fit=crop',
      bgColor: 'bg-white',
      link: '/collections/Storage'
    },
    {
      name: 'Nightstands',
      itemCount: '350+',
      items: ['Modern Nightstand', 'Classic Nightstand', 'Floating Nightstand', 'With Drawers'],
      description: 'Bedside essentials within reach',
      image: 'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=400&h=400&fit=crop',
      bgColor: 'bg-white',
      link: '/collections/Nightstand'
    }
  ];

  return (
    <section id="categories" className="py-10 md:py-16 bg-[#f5f5f5]" data-testid="category-section">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <span className="text-[#f5a623] font-semibold text-sm mb-2 block">EXPLORE</span>
          <h2 className="font-['Manrope'] text-2xl sm:text-3xl md:text-4xl font-bold text-[#2d2d2d] mb-3">
            Shop By Categories
          </h2>
          <p className="text-[#666666] max-w-xl mx-auto">
            Discover our curated collection of premium furniture for every room in your home
          </p>
        </div>

        {/* First Row - Chairs (large), Sofa, Lighting */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-4 md:mb-6">
          {/* Chairs Card - Large */}
          <div 
            className={`${categories[0].bgColor} rounded-2xl p-5 md:p-8 relative overflow-hidden group lg:row-span-2 min-h-[350px] md:min-h-[450px] shadow-sm hover:shadow-lg transition-shadow`} 
            data-testid="category-chairs"
          >
            <div className="relative z-10 max-w-[60%]">
              <Link to={categories[0].link} className="block">
                <div className="inline-flex items-center gap-1.5 bg-[#f5a623] text-white px-2.5 py-1 rounded-full text-xs md:text-sm font-medium mb-3 md:mb-4">
                  <span>{categories[0].itemCount}</span>
                  <span>Items</span>
                </div>
                <h2 className="font-['Manrope'] text-2xl sm:text-3xl md:text-4xl font-bold text-[#2d2d2d] mb-2 hover:text-[#1a4d2e] transition-colors">{categories[0].name}</h2>
                <p className="text-[#666666] text-xs md:text-sm mb-3 md:mb-4">{categories[0].description}</p>
              </Link>
              <ul className="space-y-1.5 md:space-y-2 text-[#666666] text-xs md:text-sm">
                {categories[0].items.map((item, idx) => (
                  <li key={idx}>
                    <Link 
                      to={`/collections?search=${encodeURIComponent(item)}`}
                      className="hover:text-[#1a4d2e] transition-colors flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="w-1 h-1 rounded-full bg-[#1a4d2e] opacity-50"></span>
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link to={categories[0].link} className="absolute bottom-0 right-0 w-[55%] md:w-[50%] h-[70%] md:h-[75%]">
              <img 
                src={categories[0].image} 
                alt="Chair"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>

          {/* Sofa Card */}
          <div 
            className={`${categories[1].bgColor} rounded-2xl p-5 md:p-6 relative overflow-hidden group min-h-[200px] md:min-h-[210px] shadow-sm hover:shadow-lg transition-shadow`} 
            data-testid="category-sofa"
          >
            <div className="relative z-10 max-w-[55%]">
              <Link to={categories[1].link} className="block">
                <div className="inline-flex items-center gap-1.5 bg-[#f5a623] text-white px-2.5 py-1 rounded-full text-xs md:text-sm font-medium mb-2 md:mb-3">
                  <span>{categories[1].itemCount}</span>
                  <span>Items</span>
                </div>
                <h2 className="font-['Manrope'] text-xl md:text-2xl font-bold text-[#2d2d2d] mb-2 hover:text-[#1a4d2e] transition-colors">{categories[1].name}</h2>
              </Link>
              <ul className="space-y-1 text-[#666666] text-xs md:text-sm">
                {categories[1].items.map((item, idx) => (
                  <li key={idx}>
                    <Link 
                      to={`/collections?search=${encodeURIComponent(item)}`}
                      className="hover:text-[#1a4d2e] transition-colors flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#1a4d2e] opacity-50"></span>
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link to={categories[1].link} className="absolute bottom-0 right-0 w-[50%] md:w-[45%] h-[85%]">
              <img 
                src={categories[1].image} 
                alt="Sofa"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>

          {/* Lighting Card */}
          <div 
            className={`${categories[2].bgColor} rounded-2xl p-5 md:p-6 relative overflow-hidden group min-h-[200px] md:min-h-[210px] shadow-sm hover:shadow-lg transition-shadow`} 
            data-testid="category-lighting"
          >
            <div className="relative z-10 max-w-[55%]">
              <Link to={categories[2].link} className="block">
                <div className="inline-flex items-center gap-1.5 bg-[#f5a623] text-white px-2.5 py-1 rounded-full text-xs md:text-sm font-medium mb-2 md:mb-3">
                  <span>{categories[2].itemCount}</span>
                  <span>Items</span>
                </div>
                <h2 className="font-['Manrope'] text-xl md:text-2xl font-bold text-[#2d2d2d] mb-2 hover:text-[#1a4d2e] transition-colors">{categories[2].name}</h2>
              </Link>
              <ul className="space-y-1 text-[#666666] text-xs md:text-sm">
                {categories[2].items.map((item, idx) => (
                  <li key={idx}>
                    <Link 
                      to={`/collections?search=${encodeURIComponent(item)}`}
                      className="hover:text-[#1a4d2e] transition-colors flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#1a4d2e] opacity-50"></span>
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link to={categories[2].link} className="absolute bottom-0 right-0 w-[45%] md:w-[40%] h-[85%]">
              <img 
                src={categories[2].image} 
                alt="Lighting"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>
        </div>

        {/* Second Row - Tables (large), Desks, Storage */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-4 md:mb-6">
          {/* Tables Card */}
          <div 
            className={`${categories[3].bgColor} rounded-2xl p-5 md:p-6 relative overflow-hidden group min-h-[200px] md:min-h-[210px] shadow-sm hover:shadow-lg transition-shadow`} 
            data-testid="category-tables"
          >
            <div className="relative z-10 max-w-[55%]">
              <Link to={categories[3].link} className="block">
                <div className="inline-flex items-center gap-1.5 bg-[#f5a623] text-white px-2.5 py-1 rounded-full text-xs md:text-sm font-medium mb-2 md:mb-3">
                  <span>{categories[3].itemCount}</span>
                  <span>Items</span>
                </div>
                <h2 className="font-['Manrope'] text-xl md:text-2xl font-bold text-[#2d2d2d] mb-2 hover:text-[#1a4d2e] transition-colors">{categories[3].name}</h2>
              </Link>
              <ul className="space-y-1 text-[#666666] text-xs md:text-sm">
                {categories[3].items.map((item, idx) => (
                  <li key={idx}>
                    <Link 
                      to={`/collections?search=${encodeURIComponent(item)}`}
                      className="hover:text-[#1a4d2e] transition-colors flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#1a4d2e] opacity-50"></span>
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link to={categories[3].link} className="absolute bottom-0 right-0 w-[50%] md:w-[45%] h-[85%]">
              <img 
                src={categories[3].image} 
                alt="Tables"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>

          {/* Desks Card */}
          <div 
            className={`${categories[5].bgColor} rounded-2xl p-5 md:p-6 relative overflow-hidden group min-h-[200px] md:min-h-[210px] shadow-sm hover:shadow-lg transition-shadow`} 
            data-testid="category-desks"
          >
            <div className="relative z-10 max-w-[55%]">
              <Link to={categories[5].link} className="block">
                <div className="inline-flex items-center gap-1.5 bg-[#f5a623] text-white px-2.5 py-1 rounded-full text-xs md:text-sm font-medium mb-2 md:mb-3">
                  <span>{categories[5].itemCount}</span>
                  <span>Items</span>
                </div>
                <h2 className="font-['Manrope'] text-xl md:text-2xl font-bold text-[#2d2d2d] mb-2 hover:text-[#1a4d2e] transition-colors">{categories[5].name}</h2>
              </Link>
              <ul className="space-y-1 text-[#666666] text-xs md:text-sm">
                {categories[5].items.map((item, idx) => (
                  <li key={idx}>
                    <Link 
                      to={`/collections?search=${encodeURIComponent(item)}`}
                      className="hover:text-[#1a4d2e] transition-colors flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#1a4d2e] opacity-50"></span>
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link to={categories[5].link} className="absolute bottom-0 right-0 w-[50%] md:w-[45%] h-[85%]">
              <img 
                src={categories[5].image} 
                alt="Desks"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>

          {/* Storage Card */}
          <div 
            className={`${categories[6].bgColor} rounded-2xl p-5 md:p-6 relative overflow-hidden group min-h-[200px] md:min-h-[210px] shadow-sm hover:shadow-lg transition-shadow`} 
            data-testid="category-storage"
          >
            <div className="relative z-10 max-w-[55%]">
              <Link to={categories[6].link} className="block">
                <div className="inline-flex items-center gap-1.5 bg-[#f5a623] text-white px-2.5 py-1 rounded-full text-xs md:text-sm font-medium mb-2 md:mb-3">
                  <span>{categories[6].itemCount}</span>
                  <span>Items</span>
                </div>
                <h2 className="font-['Manrope'] text-xl md:text-2xl font-bold text-[#2d2d2d] mb-2 hover:text-[#1a4d2e] transition-colors">{categories[6].name}</h2>
              </Link>
              <ul className="space-y-1 text-[#666666] text-xs md:text-sm">
                {categories[6].items.slice(0, 4).map((item, idx) => (
                  <li key={idx}>
                    <Link 
                      to={`/collections?search=${encodeURIComponent(item)}`}
                      className="hover:text-[#1a4d2e] transition-colors flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#1a4d2e] opacity-50"></span>
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link to={categories[6].link} className="absolute bottom-0 right-0 w-[45%] md:w-[40%] h-[85%]">
              <img 
                src={categories[6].image} 
                alt="Storage"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>
        </div>

        {/* Third Row - Beds (large), Nightstands */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Beds Card - Large spanning 2 columns */}
          <div 
            className={`${categories[4].bgColor} rounded-2xl p-5 md:p-8 relative overflow-hidden group min-h-[280px] md:min-h-[320px] shadow-sm hover:shadow-lg transition-shadow lg:col-span-2`} 
            data-testid="category-beds"
          >
            <div className="relative z-10 max-w-[50%] lg:max-w-[40%]">
              <Link to={categories[4].link} className="block">
                <div className="inline-flex items-center gap-1.5 bg-[#f5a623] text-white px-2.5 py-1 rounded-full text-xs md:text-sm font-medium mb-3 md:mb-4">
                  <span>{categories[4].itemCount}</span>
                  <span>Items</span>
                </div>
                <h2 className="font-['Manrope'] text-2xl sm:text-3xl md:text-4xl font-bold text-[#2d2d2d] mb-2 hover:text-[#1a4d2e] transition-colors">{categories[4].name}</h2>
                <p className="text-[#666666] text-xs md:text-sm mb-3 md:mb-4">{categories[4].description}</p>
              </Link>
              <ul className="space-y-1.5 md:space-y-2 text-[#666666] text-xs md:text-sm">
                {categories[4].items.map((item, idx) => (
                  <li key={idx}>
                    <Link 
                      to={`/collections?search=${encodeURIComponent(item)}`}
                      className="hover:text-[#1a4d2e] transition-colors flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#1a4d2e] opacity-50"></span>
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link to={categories[4].link} className="absolute bottom-0 right-0 w-[55%] md:w-[50%] lg:w-[45%] h-[80%] md:h-[90%]">
              <img 
                src={categories[4].image} 
                alt="Beds"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>

          {/* Nightstands Card */}
          <div 
            className={`${categories[7].bgColor} rounded-2xl p-5 md:p-6 relative overflow-hidden group min-h-[200px] md:min-h-[320px] shadow-sm hover:shadow-lg transition-shadow`} 
            data-testid="category-nightstands"
          >
            <div className="relative z-10 max-w-[55%]">
              <Link to={categories[7].link} className="block">
                <div className="inline-flex items-center gap-1.5 bg-[#f5a623] text-white px-2.5 py-1 rounded-full text-xs md:text-sm font-medium mb-2 md:mb-3">
                  <span>{categories[7].itemCount}</span>
                  <span>Items</span>
                </div>
                <h2 className="font-['Manrope'] text-xl md:text-2xl font-bold text-[#2d2d2d] mb-2 hover:text-[#1a4d2e] transition-colors">{categories[7].name}</h2>
                <p className="text-[#666666] text-xs md:text-sm mb-3 hidden md:block">{categories[7].description}</p>
              </Link>
              <ul className="space-y-1 text-[#666666] text-xs md:text-sm">
                {categories[7].items.map((item, idx) => (
                  <li key={idx}>
                    <Link 
                      to={`/collections?search=${encodeURIComponent(item)}`}
                      className="hover:text-[#1a4d2e] transition-colors flex items-center gap-1.5"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#1a4d2e] opacity-50"></span>
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link to={categories[7].link} className="absolute bottom-0 right-0 w-[50%] md:w-[45%] h-[75%] md:h-[70%]">
              <img 
                src={categories[7].image} 
                alt="Nightstands"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryCards;
