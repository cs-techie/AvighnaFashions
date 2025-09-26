import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-r from-purple-600 to-blue-600 h-96 md:h-[500px] overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-30"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            New Clothing
            <br />
            <span className="text-yellow-300">Collection 2025</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl">
            Discover the latest trends in fashion with our exclusive collection of premium clothing for men and women.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-gray-900 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Shop Clothes Now
          </motion.button>
        </motion.div>
      </div>
      <div className="absolute right-0 top-0 h-full w-1/2 hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=600&fit=crop"
          alt="Fashion Model"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
};

export default Hero;
