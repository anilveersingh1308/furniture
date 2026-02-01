import React from 'react';

const CategoryCards = () => {
  const categories = [
    {
      name: 'Chairs',
      itemCount: '1000+',
      items: ['Gaming Chair', 'Lounge Chair', 'Folding Chair', 'Dining Chair', 'Office Chair', 'Armchair', 'Bar Stool', 'Club Chair'],
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=500&fit=crop',
      bgColor: 'bg-white'
    },
    {
      name: 'Sofa',
      itemCount: '700+',
      items: ['Reception Sofa', 'Sectional Sofa', 'Armless Sofa', 'Curved Sofa'],
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop',
      bgColor: 'bg-white'
    },
    {
      name: 'Lighting',
      itemCount: '450+',
      items: ['Table Lights', 'Floor Lights', 'Ceiling Lights', 'Wall Lights'],
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      image: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=400&fit=crop',
      bgColor: 'bg-white'
    }
  ];

  return (
    <section id="categories" className="py-16 bg-[#f5f5f5]" data-testid="category-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chairs Card - Large */}
          <div className={`${categories[0].bgColor} rounded-2xl p-6 md:p-8 relative overflow-hidden group lg:row-span-2`} data-testid="category-chairs">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-[#f5a623] text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
                <span>{categories[0].itemCount}</span>
                <span>Items</span>
              </div>
              <h2 className="font-['Manrope'] text-3xl md:text-4xl font-bold text-[#2d2d2d] mb-2">{categories[0].name}</h2>
              <p className="text-[#666666] text-sm mb-4">{categories[0].description}</p>
              <ul className="space-y-2 text-[#666666] text-sm">
                {categories[0].items.map((item, idx) => (
                  <li key={idx} className="hover:text-[#1a4d2e] cursor-pointer transition-colors">{item}</li>
                ))}
              </ul>
            </div>
            <div className="absolute bottom-0 right-0 w-3/4 h-3/4">
              <img 
                src={categories[0].image} 
                alt="Chair"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Sofa Card */}
          <div className={`${categories[1].bgColor} rounded-2xl p-6 md:p-8 relative overflow-hidden group`} data-testid="category-sofa">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-[#f5a623] text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
                <span>{categories[1].itemCount}</span>
                <span>Items</span>
              </div>
              <h2 className="font-['Manrope'] text-2xl md:text-3xl font-bold text-[#2d2d2d] mb-2">{categories[1].name}</h2>
              <ul className="space-y-1 text-[#666666] text-sm">
                {categories[1].items.map((item, idx) => (
                  <li key={idx} className="hover:text-[#1a4d2e] cursor-pointer transition-colors">{item}</li>
                ))}
              </ul>
            </div>
            <div className="absolute bottom-0 right-0 w-1/2 h-3/4">
              <img 
                src={categories[1].image} 
                alt="Sofa"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Lighting Card */}
          <div className={`${categories[2].bgColor} rounded-2xl p-6 md:p-8 relative overflow-hidden group`} data-testid="category-lighting">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-[#f5a623] text-white px-3 py-1 rounded-full text-sm font-medium mb-4">
                <span>{categories[2].itemCount}</span>
                <span>Items</span>
              </div>
              <h2 className="font-['Manrope'] text-2xl md:text-3xl font-bold text-[#2d2d2d] mb-2">{categories[2].name}</h2>
              <ul className="space-y-1 text-[#666666] text-sm">
                {categories[2].items.map((item, idx) => (
                  <li key={idx} className="hover:text-[#1a4d2e] cursor-pointer transition-colors">{item}</li>
                ))}
              </ul>
            </div>
            <div className="absolute bottom-0 right-0 w-1/2 h-3/4">
              <img 
                src={categories[2].image} 
                alt="Lighting"
                className="w-full h-full object-contain object-bottom-right transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryCards;
