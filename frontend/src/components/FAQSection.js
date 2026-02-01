import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

const FAQSection = () => {
  const faqs = [
    {
      id: 'faq-1',
      question: 'What types of furniture do you offer?',
      answer: 'We offer a wide range of furniture including sofas, chairs, tables, beds, storage solutions, lighting, and home décor items. Our collection spans modern, contemporary, traditional, and minimalist styles to suit every home.'
    },
    {
      id: 'faq-2',
      question: 'What payment methods do you accept?',
      answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua eiusmod tempor incididunt ut labore et dolore magna aliqua'
    },
    {
      id: 'faq-3',
      question: 'Can I track my furniture delivery?',
      answer: 'Yes! Once your order is shipped, you will receive a tracking number via email. You can use this number on our website or the courier\'s website to track your delivery in real-time.'
    },
    {
      id: 'faq-4',
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for most items. Products must be in their original condition and packaging. Custom or personalized items may not be eligible for return. Please contact our customer service for assistance.'
    },
    {
      id: 'faq-5',
      question: 'What materials are used in your furniture?',
      answer: 'We use high-quality materials including solid hardwoods, premium fabrics, top-grain leather, tempered glass, and stainless steel. All our materials are carefully selected for durability and aesthetics.'
    },
    {
      id: 'faq-6',
      question: 'Are there any discounts or promotions available?',
      answer: 'Yes! We regularly offer seasonal sales, newsletter subscriber discounts, and special promotions. Sign up for our newsletter to receive 20% off your first order and stay updated on exclusive deals.'
    }
  ];

  return (
    <section className="py-10 md:py-16 lg:py-20 bg-[#f5f5f5]" data-testid="faq-section">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-2 mb-3 md:mb-4">
            <div className="w-6 md:w-8 h-0.5 bg-[#f5a623]"></div>
            <span className="text-[#1a4d2e] font-medium text-xs md:text-sm tracking-wide">Faqs</span>
            <div className="w-6 md:w-8 h-0.5 bg-[#f5a623]"></div>
          </div>
          <h2 className="font-['Manrope'] text-2xl sm:text-3xl md:text-4xl font-bold text-[#2d2d2d]">
            Question? <span className="text-[#1a4d2e] underline decoration-[#f5a623] underline-offset-4">Look here.</span>
          </h2>
        </div>
        
        {/* FAQ Accordion */}
        <Accordion type="single" collapsible defaultValue="faq-2" className="space-y-2 md:space-y-4">
          {faqs.map((faq) => (
            <AccordionItem 
              key={faq.id} 
              value={faq.id}
              className="bg-white rounded-lg md:rounded-xl border-none overflow-hidden shadow-sm data-[state=open]:bg-[#1a4d2e] data-[state=open]:text-white transition-all"
              data-testid={faq.id}
            >
              <AccordionTrigger className="px-4 md:px-6 py-4 md:py-5 hover:no-underline text-left font-['Manrope'] font-medium text-sm md:text-base [&[data-state=open]]:text-white [&[data-state=open]_svg]:text-white">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-4 md:px-6 pb-4 md:pb-5 text-white/90 text-xs md:text-sm leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
