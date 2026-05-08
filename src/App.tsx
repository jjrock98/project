import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import CatalogPage from './pages/CatalogPage';
import CartPage from './pages/CartPage';
import ContactsPage from './pages/ContactsPage';

type Page = 'catalog' | 'contacts' | 'cart';

function AppContent() {
  const [page, setPage] = useState<Page>('catalog');

  return (
    <div className="font-sans antialiased">
      <Navbar
        currentPage={page === 'cart' ? 'catalog' : (page as 'catalog' | 'contacts')}
        onNavigate={p => setPage(p)}
      />
      {page === 'catalog' && <CatalogPage onGoToCart={() => setPage('cart')} />}
      {page === 'cart' && <CartPage onBack={() => setPage('catalog')} />}
      {page === 'contacts' && <ContactsPage />}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
