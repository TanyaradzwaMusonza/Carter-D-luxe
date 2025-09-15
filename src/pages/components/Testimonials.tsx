import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight, Heart, Building, Users } from 'lucide-react';
import Link from 'next/link';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      text: "Absolutely exceptional service! Cater D'Luxe transformed our wedding into a magical experience. Every detail was perfect, from the exquisite appetizers to the stunning presentation. Our guests are still talking about the incredible food months later!",
      author: "Sarah & Michael Thompson",
      event: "Wedding Reception - 150 Guests",
      rating: 5,
      image: "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      category: "wedding",
      icon: <Heart className="h-5 w-5" />
    },
    {
      id: 2,
      text: "Professional, elegant, and absolutely delicious. Our annual corporate gala was a tremendous success thanks to their impeccable catering and seamless service. The team handled everything flawlessly, allowing us to focus on our guests.",
      author: "James Rodriguez",
      event: "Corporate Gala - 300 Guests",
      rating: 5,
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      category: "corporate",
      icon: <Building className="h-5 w-5" />
    },
    {
      id: 3,
      text: "From planning to execution, everything was flawless. The team made our 25th anniversary celebration truly unforgettable. The personalized menu reflected our journey together beautifully. Highly recommend for special occasions!",
      author: "Eleanor & David Chen",
      event: "Anniversary Celebration - 80 Guests",
      rating: 5,
      image: "https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      category: "private",
      icon: <Users className="h-5 w-5" />
    },
    {
      id: 4,
      text: "The attention to detail was remarkable. Our product launch event needed to impress industry leaders, and Cater D'Luxe exceeded all expectations. The food presentation was Instagram-worthy, and the service was white-glove professional.",
      author: "Alexandra Martinez",
      event: "Product Launch - 120 Guests",
      rating: 5,
      image: "https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      category: "corporate",
      icon: <Building className="h-5 w-5" />
    },
    {
      id: 5,
      text: "Chef Isabella's culinary artistry is unmatched. Our intimate dinner party for 20 felt like dining at a Michelin-starred restaurant. Every course was a masterpiece, perfectly paired with wines. Simply extraordinary!",
      author: "Robert & Catherine Williams",
      event: "Private Dinner Party - 20 Guests",
      rating: 4,
      image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      category: "private",
      icon: <Users className="h-5 w-5" />
    },
    {
      id: 6,
      text: "Outstanding canteen management services for our corporate headquarters. The daily menu variety keeps our 500+ employees happy and well-fed. Professional, reliable, and consistently excellent quality.",
      author: "Mark Thompson, HR Director",
      event: "Corporate Canteen Management",
      rating: 5,
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      category: "corporate",
      icon: <Building className="h-5 w-5" />
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying]);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="py-15">
        <section className="relative py-1 bg-gradient-to-br from-burgundy to-charcoal text-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                  >
                    <h1 className="text-3xl md:text-4xl text-black font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                      Client Testimonials
                    </h1>
                    <p className="text-lg text-black mb-12">
                      Don't just take our word for it - hear from satisfied clients who've experienced 
                      the Cater D'Luxe difference firsthand.
                    </p>
                  </motion.div>
                </div>
              </section>
     
      {/* Featured Testimonial Carousel */}
      <section className="py-10 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden"
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                  <div className="lg:col-span-2 bg-burgundy p-12 flex flex-col justify-center items-center text-black">
                    <div className="text-center">
                      <img
                        src={currentTestimonial.image}
                        alt={currentTestimonial.author}
                        className="w-24 h-24 rounded-full mx-auto mb-6 object-cover border-4 border-gold shadow-lg "
                      />
                      <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {currentTestimonial.author}
                      </h3>
                      <div className="flex items-center justify-center space-x-1 mb-2">
                        {currentTestimonial.icon}
                        <span className="text-gold font-semibold">{currentTestimonial.event}</span>
                      </div>
                      <div className="flex justify-center space-x-1 mb-4">
                        {[...Array(currentTestimonial.rating)].map((_, i) => (
                          <Star key={i} size={16} className="fill-gold text-gold" />
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-3 p-12 flex flex-col justify-center">
                    <Quote className="h-16 w-16 text-gold mb-6" />
                    <p className="text-xl leading-relaxed text-gray-700 mb-8 italic">
                      "{currentTestimonial.text}"
                    </p>
                    <div className="flex justify-between items-center">
                      <div className="flex space-x-2">
                        {testimonials.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${
                              index === currentIndex ? 'bg-burgundy scale-125' : 'bg-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={prevTestimonial}
                          className="p-2 bg-black text-white rounded-full hover:bg-gold hover:text-charcoal transition-all duration-300 transform hover:scale-110"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          onClick={nextTestimonial}
                          className="p-2 bg-black text-white rounded-full hover:bg-gold hover:text-charcoal transition-all duration-300 transform hover:scale-110"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
    
    </div>
  );
};

export default Testimonials;
