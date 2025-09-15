import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Building, Users, Utensils, ChefHat, Settings } from 'lucide-react';
import Image from 'next/image';

const Gallery = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState<any>(null);

  const filters = [
    { id: 'all', label: 'All Events', icon: <Utensils size={16} /> },
    { id: 'weddings', label: 'Weddings', icon: <Heart size={16} /> },
    { id: 'corporate', label: 'Corporate', icon: <Building size={16} /> },
    { id: 'private', label: 'Private Events', icon: <Users size={16} /> },
    { id: 'catering', label: 'Catering', icon: <ChefHat size={16} /> },
    { id: 'canteen', label: 'Canteen', icon: <Settings size={16} /> }
  ];

  const galleryImages = [
    { id: 1, src: '/cater/IMG-20250822-WA0046.jpg', category: 'weddings', title: 'Elegant Wedding Reception', description: 'A breathtaking garden wedding with custom floral arrangements and gourmet dining.' },
    { id: 2, src: '/cater/IMG-20250822-WA0052.jpg', category: 'corporate', title: 'Corporate Gala Dinner', description: 'Sophisticated corporate event with premium service and exquisite presentation.' },
    { id: 3, src: '/cater/IMG-20250822-WA0051.jpg', category: 'catering', title: 'Gourmet Appetizer Display', description: 'Artfully presented canapés and hors d\'oeuvres for a luxury cocktail reception.' },
    { id: 4, src: '/catering pics/pexels-matvalina-15472006.jpg', category: 'private', title: 'Birthday Celebration', description: 'Intimate family celebration with personalized menu and elegant table setting.' },
    { id: 5, src: '/cater/IMG-20250822-WA0045.jpg', category: 'catering', title: 'Culinary Artistry', description: 'Our chefs create visual masterpieces that taste as amazing as they look.' },
    { id: 6, src: '/cater/IMG-20250822-WA0042.jpg', category: 'canteen', title: 'Corporate Canteen Service', description: 'Daily fresh meals and healthy options for corporate dining facilities.' }
  ];

  const filteredImages = selectedFilter === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedFilter);

  return (
    <div>
      {/* Gallery Header */}
      <section className="py-9 bg-gradient-to-br from-burgundy to-charcoal text-black ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our Gallery
            </h1>
            <p className="text-lg mt-4">
              Explore our portfolio of exceptional events and discover the artistry behind every culinary creation and memorable celebration.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`flex items-center space-x-2 px-5 py-2 rounded-full transition-all duration-300 transform hover:scale-105 ${
                  selectedFilter === filter.id
                    ? 'bg-burgundy text-gray-900 shadow-lg'
                    : 'bg-white text-gray-900 hover:bg-gold hover:text-charcoal shadow-md'
                }`}
              >
                {filter.icon}
                <span className="font-semibold">{filter.label}</span>
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-5 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                    <Image
                      src={image.src}
                      alt={image.title}
                      width={500}
                      height={320}
                      className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {image.title}
                      </h3>
                      <p className="text-sm text-gray-200 line-clamp-2">{image.description}</p>
                    </div>
                    <div className="absolute top-4 right-4 bg-gold text-charcoal px-3 py-1 rounded-full text-xs font-semibold capitalize">
                      {image.category}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 bg-white bg-opacity-20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-opacity-30 transition-all duration-200"
              >
                <X size={24} />
              </button>

              <Image
                src={selectedImage.src}
                alt={selectedImage.title}
                width={800}
                height={600}
                className="w-full h-auto max-h-[70vh] object-contain"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-charcoal" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {selectedImage.title}
                </h3>
                <div className="flex items-center mb-4">
                  <span className="bg-gold text-charcoal px-3 py-1 rounded-full text-sm font-semibold capitalize">
                    {selectedImage.category}
                  </span>
                </div>
                <p className="text-gray-600">{selectedImage.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
