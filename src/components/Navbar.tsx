import { useState } from 'react';
import { Menu, X, ShoppingBag, ChevronDown } from 'lucide-react';

type Page = 'catalog' | 'contacts';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNav('catalog')}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
              <ShoppingBag size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900 group-hover:text-amber-600 transition-colors">
              Claros Importados
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            <div className="relative">
              <button
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentPage === 'catalog'
                    ? 'bg-amber-50 text-amber-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                Menú
                <ChevronDown size={14} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {dropdownOpen && (
                <div
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                  className="absolute top-full right-0 mt-1 w-44 bg-white border border-gray-100 rounded-xl shadow-lg py-1 z-50"
                >
                  <button
                    onClick={() => handleNav('catalog')}
                    className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${
                      currentPage === 'catalog' ? 'text-amber-600 bg-amber-50' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Catálogo
                  </button>
                  <button
                    onClick={() => handleNav('contacts')}
                    className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${
                      currentPage === 'contacts' ? 'text-amber-600 bg-amber-50' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Contactos
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-2">
          <button
            onClick={() => handleNav('catalog')}
            className={`w-full text-left px-6 py-3 text-sm font-medium transition-colors ${
              currentPage === 'catalog' ? 'text-amber-600 bg-amber-50' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            Catálogo
          </button>
          <button
            onClick={() => handleNav('contacts')}
            className={`w-full text-left px-6 py-3 text-sm font-medium transition-colors ${
              currentPage === 'contacts' ? 'text-amber-600 bg-amber-50' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            Contactos
          </button>
        </div>
      )}
    </nav>
  );
}
