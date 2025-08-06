import React from 'react';
import { FileText, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="bg-blue-600 p-2 rounded-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold">QuickHire</span>
          </div>
          
          <div className="flex flex-col items-center md:items-end space-y-2">
            <p className="text-gray-400 flex items-center space-x-1">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>for job seekers</span>
            </p>
            <p className="text-gray-500 text-sm">
              © 2025 QuickHire. Free resume builder for everyone.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;