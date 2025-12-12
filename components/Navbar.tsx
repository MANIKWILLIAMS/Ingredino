
import React, { useState } from 'react';
import { ScanBarcode, Menu, X, Zap } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onChangeView: (view: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onChangeView }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'analyzer', label: 'Analyzer' },
    { id: 'compare', label: 'Compare' },
    { id: 'check', label: 'Check' },
    { id: 'product-search', label: 'Search' },
    { id: 'summary', label: 'Summary' },
  ];

  const handleNavClick = (viewId: string) => {
    onChangeView(viewId);
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Left: Logo (Fixed Width for Balance) */}
          <div 
            className="flex items-center gap-2 cursor-pointer group w-48" 
            onClick={() => handleNavClick('home')}
          >
            <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-2.5 rounded-xl shadow-lg shadow-emerald-200 group-hover:scale-105 transition-transform duration-300">
              <ScanBarcode className="text-white w-6 h-6" />
            </div>
            <span className="font-bold text-2xl tracking-tight text-gray-900 group-hover:text-emerald-600 transition-colors">
              Ingredino
            </span>
          </div>

          {/* Center: Desktop Navigation (Flex-1 to center) */}
          <div className="hidden md:flex items-center justify-center gap-6 flex-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-sm font-medium transition-colors ${
                  currentView === link.id 
                    ? 'text-emerald-600 font-bold' 
                    : 'text-gray-600 hover:text-emerald-600'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right: Spacer & Mobile Menu (Fixed Width to match Left) */}
          <div className="flex items-center justify-end w-48">
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-xl animate-fade-in z-40">
          <div className="px-4 py-6 space-y-4 flex flex-col">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left text-lg font-medium py-2 px-4 rounded-xl ${
                  currentView === link.id 
                    ? 'bg-emerald-50 text-emerald-600' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="h-px bg-gray-100 my-2"></div>
            <div className="flex items-center justify-center gap-2 pt-4 text-xs text-gray-400 font-medium">
               <Zap size={12} className="text-yellow-400" /> Powered by Gemini 3.0
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
