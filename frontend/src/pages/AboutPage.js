import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Users, Award, Truck, HeadphonesIcon, CheckCircle, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AboutPage = () => {
  const stats = [
    { value: '15+', label: 'Years of Experience' },
    { value: '50K+', label: 'Happy Customers' },
    { value: '10K+', label: 'Products Sold' },
    { value: '99%', label: 'Satisfaction Rate' },
  ];

  const values = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'We source only the finest materials and work with skilled craftsmen to create furniture that lasts.',
    },
    {
      icon: Users,
      title: 'Customer Focused',
      description: 'Your satisfaction is our priority. We listen, adapt, and deliver beyond expectations.',
    },
    {
      icon: Truck,
      title: 'Reliable Delivery',
      description: 'White-glove delivery service ensures your furniture arrives safely and on time.',
    },
    {
      icon: HeadphonesIcon,
      title: '24/7 Support',
      description: 'Our dedicated support team is always here to help you with any questions.',
    },
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    },
    {
      name: 'Michael Chen',
      role: 'Head of Design',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    },
    {
      name: 'Emily Davis',
      role: 'Customer Success',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    },
    {
      name: 'David Wilson',
      role: 'Operations Manager',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-[#1a4d2e] text-white py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-['Manrope']">
              About ShopEmore
            </h1>
            <p className="text-white/80 text-lg md:text-xl">
              Crafting beautiful spaces with premium furniture since 2009
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#f5f5f5] to-transparent"></div>
      </section>

      {/* Story Section */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop"
                alt="Our Story"
                className="rounded-2xl shadow-lg w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#f5a623] text-white p-6 rounded-xl shadow-lg hidden md:block">
                <p className="text-3xl font-bold">15+</p>
                <p className="text-sm">Years of Excellence</p>
              </div>
            </div>
            <div>
              <span className="text-[#f5a623] font-semibold mb-2 block">OUR STORY</span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2d2d2d] mb-4 font-['Manrope']">
                Bringing Quality Furniture to Your Home
              </h2>
              <p className="text-gray-600 mb-4">
                Founded in 2009, ShopEmore began with a simple mission: to make beautiful, 
                high-quality furniture accessible to everyone. What started as a small workshop 
                has grown into a trusted name in home furnishing.
              </p>
              <p className="text-gray-600 mb-6">
                Today, we work with skilled artisans and sustainable suppliers worldwide to bring 
                you furniture that combines timeless design with modern functionality. Every piece 
                in our collection is crafted with care and built to last.
              </p>
              <ul className="space-y-3 mb-6">
                {['Sustainable materials', 'Expert craftsmanship', 'Timeless designs', 'Customer satisfaction'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-[#1a4d2e]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/collections">
                <Button className="bg-[#1a4d2e] hover:bg-[#2d5a3e] text-white">
                  Explore Our Collection
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#1a4d2e] py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#f5a623] mb-2">
                  {stat.value}
                </p>
                <p className="text-white/80 text-sm md:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-12">
            <span className="text-[#f5a623] font-semibold mb-2 block">OUR VALUES</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2d2d2d] font-['Manrope']">
              What Sets Us Apart
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {values.map((value) => (
              <div 
                key={value.title}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-center"
              >
                <div className="w-14 h-14 bg-[#1a4d2e]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-[#1a4d2e]" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-[#2d2d2d]">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-12">
            <span className="text-[#f5a623] font-semibold mb-2 block">OUR TEAM</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2d2d2d] font-['Manrope']">
              Meet the People Behind ShopEmore
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-bold text-[#2d2d2d]">{member.name}</h3>
                <p className="text-gray-600 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-[#f5a623] fill-[#f5a623]" />
              ))}
            </div>
            <blockquote className="text-xl md:text-2xl text-gray-700 italic mb-6">
              "ShopEmore transformed our home with their beautiful furniture. The quality is outstanding 
              and their customer service made the whole experience wonderful."
            </blockquote>
            <p className="font-bold text-[#2d2d2d]">Jennifer Martinez</p>
            <p className="text-gray-600 text-sm">Verified Customer</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
