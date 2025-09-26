import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Heart, Search } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-25"
            onClick={onClose}
          />

          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 left-0 bottom-0 w-full max-w-sm bg-white shadow-xl"
          >
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold">Menu</h2>
              <button onClick={onClose} className="p-2">
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="p-4">
              {/* Search */}
              <div className="relative mb-6">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search clothes..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Navigation */}
              <nav className="space-y-4">
                <a href="#" className="block text-lg font-medium text-gray-900 py-2">Women</a>
                <a href="#" className="block text-lg font-medium text-gray-900 py-2">Men</a>
                <a href="#" className="block text-lg font-medium text-red-600 py-2">Sale</a>
              </nav>

              {/* User actions */}
              <div className="mt-8 pt-8 border-t space-y-4">
                <a href="#" className="flex items-center text-gray-700 py-2">
                  <User className="h-5 w-5 mr-3" />
                  Account
                </a>
                <a href="#" className="flex items-center text-gray-700 py-2">
                  <Heart className="h-5 w-5 mr-3" />
                  Wishlist
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
