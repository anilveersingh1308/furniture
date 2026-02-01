import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      id: 1,
      name: 'Leslie Alexander',
      role: 'Architecture',
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
      text: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa'
    },
    {
      id: 2,
      name: 'Jenny Wilson',
      role: 'Interior Designer',
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
      text: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa'
    },
    {
      id: 3,
      name: 'Robert Fox',
      role: 'Home Owner',
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.'
    }
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % Math.ceil(testimonials.length / 2));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + Math.ceil(testimonials.length / 2)) % Math.ceil(testimonials.length / 2));
  };

  return (
    <section id="testimonials" className="py-10 md:py-16 lg:py-20 bg-white" data-testid="testimonials-section">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-2 mb-3 md:mb-4">
            <div className="w-6 md:w-8 h-0.5 bg-[#f5a623]"></div>
            <span className="text-[#1a4d2e] font-medium text-xs md:text-sm tracking-wide">Testimonial</span>
            <div className="w-6 md:w-8 h-0.5 bg-[#f5a623]"></div>
          </div>
          <h2 className="font-['Manrope'] text-2xl sm:text-3xl md:text-4xl font-bold text-[#2d2d2d]">
            What Our Clients Say
          </h2>
        </div>
        
        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
          {testimonials.slice(0, 2).map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-white rounded-xl md:rounded-2xl p-5 md:p-6 lg:p-8 border border-gray-100 hover:shadow-lg transition-all duration-300 shadow-sm"
              data-testid={`testimonial-${testimonial.id}`}
            >
              <div className="flex items-start gap-3 md:gap-4">
                {/* Avatar with green border */}
                <div className="relative flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden border-[3px] md:border-4 border-[#1a4d2e]">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-['Manrope'] font-semibold text-[#2d2d2d] text-sm md:text-base lg:text-lg">{testimonial.name}</h4>
                      <p className="text-[#666666] text-xs md:text-sm">{testimonial.role}</p>
                      <div className="flex items-center gap-0.5 md:gap-1 mt-0.5 md:mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={12} className="md:w-3.5 md:h-3.5 text-[#f5a623]" fill="#f5a623" />
                        ))}
                        <span className="text-[#2d2d2d] font-medium text-xs md:text-sm ml-1">{testimonial.rating}</span>
                      </div>
                    </div>
                    <Quote className="text-[#1a4d2e] w-7 h-7 md:w-8 md:h-8 lg:w-10 lg:h-10 flex-shrink-0" />
                  </div>
                </div>
              </div>
              
              <p className="text-[#666666] leading-relaxed mt-3 md:mt-4 text-xs md:text-sm lg:text-base">
                {testimonial.text}
              </p>
            </div>
          ))}
        </div>
        
        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-6 md:mt-8">
          <button 
            onClick={prevSlide}
            className="w-7 h-7 md:w-8 md:h-8 rounded-full border border-[#1a4d2e] flex items-center justify-center text-[#1a4d2e] hover:bg-[#1a4d2e] hover:text-white transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={14} className="md:w-4 md:h-4" />
          </button>
          <div className="flex items-center gap-1.5 md:gap-2">
            {[0, 1].map((dot) => (
              <button
                key={dot}
                onClick={() => setActiveIndex(dot)}
                className={`h-1 rounded-full transition-all ${
                  activeIndex === dot ? 'bg-[#1a4d2e] w-8 md:w-12' : 'bg-gray-300 w-6 md:w-8'
                }`}
                aria-label={`Slide ${dot + 1}`}
              />
            ))}
          </div>
          <button 
            onClick={nextSlide}
            className="w-7 h-7 md:w-8 md:h-8 rounded-full border border-[#1a4d2e] flex items-center justify-center text-[#1a4d2e] hover:bg-[#1a4d2e] hover:text-white transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={14} className="md:w-4 md:h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
