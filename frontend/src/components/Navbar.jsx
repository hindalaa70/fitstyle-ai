import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import { FiBell, FiUser } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div
          onClick={() => navigate('/')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <HiSparkles className="text-white text-sm" />
          </div>
          <span className="font-bold text-primary text-lg">FitStyle AI</span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => navigate('/')}
            className="text-primary font-semibold border-b-2 border-primary pb-1"
          >
            Home
          </button>
          <button
            onClick={() => navigate('/results')}
            className="text-gray-400 font-medium hover:text-primary transition-colors"
          >
            Outfits
          </button>
        </div>

        {/* Right Icons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-gray-400 hover:text-primary transition-colors">
            <FiBell size={20} />
          </button>
          <button
            onClick={() => navigate('/signin')}
            className="text-gray-400 hover:text-primary transition-colors"
          >
            <FiUser size={20} />
          </button>
          <button
            onClick={() => navigate('/signup')}
            className="btn-primary text-sm px-5 py-2"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-primary"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-4">
          <button onClick={() => navigate('/')} className="block text-primary font-semibold">
            Home
          </button>
          <button onClick={() => navigate('/results')} className="block text-gray-500">
            Outfits
          </button>
          <button onClick={() => navigate('/signin')} className="block text-gray-500">
            Sign In
          </button>
          <button onClick={() => navigate('/signup')} className="btn-primary w-full text-center">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;