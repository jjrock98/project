// src/components/ProductCard.tsx
import { MessageCircle, Package, ShoppingCart } from 'lucide-react';
// Asegúrate de que ImageGallery esté adaptado también si tiene un fondo blanco duro
import ImageGallery from './ImageGallery'; 
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '5491100000000';

function formatPrice(n: number) {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n);
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleOrder = () => {
    const msg = product.whatsappMessage
      || `Hola! Me interesa hacer un pedido anticipado del producto: *${product.name}*. ¿Cuándo estaría disponible? Muchas gracias.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const hasImages = product.images && product.images.length > 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-300 flex flex-col">
      {/* Image gallery */}
      <div className="p-3 pb-0">
        {hasImages ? (
          <ImageGallery images={product.images} productName={product.name} />
        ) : (
          <div className="w-full aspect-square bg-gray-50 dark:bg-gray-700 rounded-xl flex items-center justify-center">
            <Package size={40} className="text-gray-300 dark:text-gray-500" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        {/* Name */}
        <h3 className="font-semibold text-gray-900 dark:text-white text-base leading-snug">{product.name}</h3>

        {/* Description */}
        {product.description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3">{product.description}</p>
        )}

        {/* Colors */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">Colores:</span>
            {product.colors.map((color, i) => (
              <span
                key={i}
                title={color}
                className="w-5 h-5 rounded-full border-2 border-white dark:border-gray-800 shadow-sm ring-1 ring-gray-200 dark:ring-gray-600 flex-shrink-0"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}

        {/* Stock badge */}
        <div className="flex items-center gap-1.5">
          <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-emerald-400' : 'bg-red-400'}`} />
          <span className={`text-xs font-medium ${product.stock > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
            {product.stock > 0 ? `${product.stock} en stock` : 'Sin stock'}
          </span>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Pricing & actions - AQUÍ ESTÁN LOS DOS BOTONES CONECTADOS */}
        {product.stock > 0 ? (
          <div className="space-y-2 mt-auto">
            {/* Botón 1: Docena */}
            <button
              onClick={() => addItem(product, 'dozen')}
              className="w-full flex items-center justify-between bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
            >
              <span className="flex items-center gap-2">
                <ShoppingCart size={15} />
                Docena
              </span>
              <span>{formatPrice(product.priceDozen || 0)}</span>
            </button>
            
            {/* Botón 2: Media Docena */}
            <button
              onClick={() => addItem(product, 'halfDozen')}
              className="w-full flex items-center justify-between bg-white dark:bg-gray-800 hover:bg-amber-50 dark:hover:bg-gray-700 active:bg-amber-100 border-2 border-amber-500 text-amber-700 dark:text-amber-500 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
            >
              <span className="flex items-center gap-2">
                <ShoppingCart size={15} />
                Media Docena
              </span>
              <span>{formatPrice(product.priceHalfDozen || 0)}</span>
            </button>
          </div>
        ) : product.byOrder ? (
          <button
            onClick={handleOrder}
            className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors mt-auto"
          >
            <MessageCircle size={15} />
            Consultar pedido anticipado
          </button>
        ) : (
          <div className="w-full flex items-center justify-center bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 px-4 py-2.5 rounded-xl text-sm font-medium mt-auto cursor-not-allowed select-none">
            Sin stock disponible
          </div>
        )}
      </div>
    </div>
  );
}