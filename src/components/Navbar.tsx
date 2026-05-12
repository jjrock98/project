import { useState } from 'react';
import { Menu, X, ShoppingBag, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

type Page = 'catalog' | 'contacts' | 'cart';

interface NavbarProps {
  currentPage: 'catalog' | 'contacts';
  onNavigate: (page: Page) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { totalItems } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <button onClick={() => onNavigate('catalog')} className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-white">
            <ShoppingBag size={18} />
          </div>
          <span className="text-xl font-bold dark:text-white">Claros Importados</span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => onNavigate('catalog')}
            className={`${currentPage === 'catalog' ? 'text-amber-600' : 'text-gray-600 dark:text-gray-300'}`}
          >
            Catálogo
          </button>
          <button 
            onClick={() => onNavigate('contacts')}
            className={`${currentPage === 'contacts' ? 'text-amber-600' : 'text-gray-600 dark:text-gray-300'}`}
          >
            Contactos
          </button>
          
          <div className="h-6 w-[1px] bg-gray-200 dark:bg-gray-600" />

          {/* Iconos de acción */}
          <button onClick={toggleTheme} className="text-gray-600 dark:text-gray-300">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button onClick={() => onNavigate('cart')} className="relative text-gray-600 dark:text-gray-300">
            <ShoppingBag size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden dark:text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Content */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-gray-800 p-4 space-y-4 border-t dark:border-gray-700">
          <button onClick={() => {onNavigate('catalog'); setMobileOpen(false)}} className="block w-full text-left dark:text-white">Catálogo</button>
          <button onClick={() => {onNavigate('contacts'); setMobileOpen(false)}} className="block w-full text-left dark:text-white">Contactos</button>
          <button onClick={toggleTheme} className="flex items-center gap-2 dark:text-white">
            {isDark ? <Sun size={20} /> : <Moon size={20} />} {isDark ? 'Modo Claro' : 'Modo Oscuro'}
          </button>
        </div>
      )}
    </nav>
  );
}