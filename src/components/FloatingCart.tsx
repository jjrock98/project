import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface FloatingCartProps {
  onOpen: () => void;
}

export default function FloatingCart({ onOpen }: FloatingCartProps) {
  const { totalItems } = useCart();

  if (totalItems === 0) return null;

  return (
    <button
      onClick={onOpen}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white pl-5 pr-4 py-3.5 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 group animate-bounce-once"
      aria-label="Ver carrito"
    >
      <div className="relative">
        <ShoppingCart size={22} />
        <span className="absolute -top-2.5 -right-2.5 bg-white text-amber-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
          {totalItems > 99 ? '99+' : totalItems}
        </span>
      </div>
      <span className="text-sm font-semibold pr-1">Ver carrito</span>
    </button>
  );
}
