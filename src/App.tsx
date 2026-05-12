import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import CatalogPage from './pages/CatalogPage';
import CartPage from './pages/CartPage';
import ContactsPage from './pages/ContactsPage';

type Page = 'catalog' | 'contacts' | 'cart';

function AppContent() {
  const [page, setPage] = useState<Page>('catalog');

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar
        currentPage={page === 'cart' ? 'catalog' : (page as 'catalog' | 'contacts')}
        onNavigate={p => setPage(p)}
      />
      
      <main className="pt-20 pb-10">
        {/* Renderizado condicional de pantallas */}
        {page === 'catalog' && (
          <CatalogPage onGoToCart={() => setPage('cart')} />
        )}
        
        {page === 'cart' && (
          <CartPage onBack={() => setPage('catalog')} />
        )}
        
        {page === 'contacts' && (
          <ContactsPage />
        )}
      </main>

      {/* Botón simple para ir al carrito si no quieres un archivo separado */}
      {page === 'catalog' && (
        <button 
          onClick={() => setPage('cart')}
          className="fixed bottom-6 right-6 bg-amber-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform md:hidden"
        >
          🛒 Ver Carrito
        </button>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ThemeProvider>
  );
}