import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <h4 className="text-lg font-bold tracking-tighter">ACTUALITY</h4>
          <p className="text-xs text-gray-400 mt-1">© {new Date().getFullYear()} Independent Journalism.</p>
        </div>
        <div className="flex space-x-6 text-sm font-medium text-gray-500">
          <a href="#" className="hover:text-black transition-colors">Manifesto</a>
          <a href="#" className="hover:text-black transition-colors">Ethics</a>
          <a href="#" className="hover:text-black transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;