import React from 'react';
import { HiSparkles } from 'react-icons/hi';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <HiSparkles className="text-white text-sm" />
              </div>
              <span className="font-bold text-white text-lg">FitStyle AI</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your AI-powered personal stylist for the modern woman.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white">Quick Links</h4>
            <div className="space-y-2">
              <p className="text-gray-400 text-sm hover:text-primary 
                            cursor-pointer transition-colors">Home</p>
              <p className="text-gray-400 text-sm hover:text-primary 
                            cursor-pointer transition-colors">How It Works</p>
              <p className="text-gray-400 text-sm hover:text-primary 
                            cursor-pointer transition-colors">Collections</p>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white">Contact</h4>
            <p className="text-gray-400 text-sm">support@fitstyle.ai</p>
            <p className="text-gray-400 text-sm">© 2025 FitStyle AI</p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            © 2025 FitStyle AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;