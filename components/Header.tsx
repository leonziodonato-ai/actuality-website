import React from 'react';
import { Menu, Search, X } from 'lucide-react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onViewChange }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const dateStr = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Left: Mobile Menu & Date */}
          <div className="flex items-center space-x-6 w-1/3">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 -ml-2 hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <span className="hidden md:block text-xs font-bold tracking-widest text-gray-900 uppercase border-l border-gray-300 pl-6 h-6 flex items-center">
              {dateStr}
            </span>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex flex-col items-center justify-center cursor-pointer group w-1/3" onClick={() => onViewChange(AppView.READER)}>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-black leading-none mb-1">
              ACTUALITY.
            </h1>
            <span className="hidden md:block text-[10px] tracking-[0.3em] font-medium text-gray-500 uppercase">
              Cutting through the noise
            </span>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center justify-end space-x-6 w-1/3">
             <button 
                onClick={() => onViewChange(currentView === AppView.READER ? AppView.BRAND_KIT : AppView.READER)}
                className={`text-[10px] font-black tracking-widest px-4 py-2 uppercase border-2 transition-all ${currentView === AppView.BRAND_KIT ? 'bg-black text-white border-black' : 'bg-transparent text-black border-black hover:bg-black hover:text-white'}`}
             >
                {currentView === AppView.READER ? 'Brand Kit & Downloads' : 'The Newspaper'}
             </button>
            <button className="hidden sm:block p-2 hover:bg-gray-100 rounded-full transition-colors text-black">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-24 left-0 w-full bg-white border-b border-gray-100 py-8 shadow-xl z-50 animate-fade-in-down">
          <nav className="flex flex-col items-center space-y-6 text-xl font-bold tracking-tight">
            <a href="#" className="hover:text-gray-500 transition-colors">Today's Story</a>
            <a href="#" className="hover:text-gray-500 transition-colors">Manifesto</a>
            <a href="#" className="hover:text-gray-500 transition-colors">Archive</a>
            <a href="#" className="hover:text-gray-500 transition-colors">Subscribe</a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;