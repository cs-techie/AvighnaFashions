import React from 'react';
import { Search, ShoppingBag, User, Menu, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { getTotalItems, toggleCart } = useCart();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
          >
            <Menu className="h-6 w-6" />
          </button>

          {/* Logo */}
          <div className="flex-shrink-0 mr-8 lg:mr-12">
            <div className="text-left">
              <div className="text-2xl font-bold text-gray-900 tracking-tight">
                Avighna
                <span className="text-xs font-medium text-purple-600 ml-1 uppercase tracking-wide">
                  FASHIONS
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 mr-8">
            <a href="#" className="text-gray-900 hover:text-gray-600 px-3 py-2 text-sm font-medium">Women</a>
            <a href="#" className="text-gray-900 hover:text-gray-600 px-3 py-2 text-sm font-medium">Men</a>
            <a href="#" className="text-red-600 hover:text-red-700 px-3 py-2 text-sm font-medium">Sale</a>
          </nav>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-lg mx-4 lg:mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Search for clothes..."
              />
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-3 lg:space-x-4 ml-4">
            <button className="text-gray-400 hover:text-gray-500 p-2">
              <Search className="h-6 w-6 md:hidden" />
            </button>
            <button className="text-gray-400 hover:text-gray-500 p-2">
              <Heart className="h-6 w-6" />
            </button>
            <button className="text-gray-400 hover:text-gray-500 p-2">
              <User className="h-6 w-6" />
            </button>
            <button 
              onClick={toggleCart}
              className="text-gray-400 hover:text-gray-500 relative p-2"
            >
              <ShoppingBag className="h-6 w-6" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
