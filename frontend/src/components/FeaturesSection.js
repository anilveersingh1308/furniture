import React from 'react';
import { Truck, CreditCard, Headphones } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'Free shipping for orders above $100',
      bgColor: 'bg-[#f5a623]'
    },
    {
      icon: CreditCard,
      title: 'Flexible Payment',
      description: 'Multiple secure payment options',
      bgColor: 'bg-[#f5a623]'
    },
    {
      icon: Headphones,
      title: '24×7 Support',
      description: 'We support online all days',
      bgColor: 'bg-[#f5a623]'
    }
  ];

  return (
    <section className="py-6 md:py-10 bg-white" data-testid="features-section">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 md:gap-4 p-4 md:p-5 lg:p-6 rounded-xl hover:shadow-lg transition-all duration-300 group bg-white"
              data-testid={`feature-${index}`}
            >
              <div className={`${feature.bgColor} w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-md`}>
                <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <div>
                <h3 className="font-['Manrope'] font-semibold text-[#2d2d2d] text-sm md:text-base lg:text-lg">{feature.title}</h3>
                <p className="text-[#666666] text-xs md:text-sm">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
