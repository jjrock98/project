import { useState } from 'react';
import { ArrowLeft, MapPin, Truck, Package, MessageCircle, Minus, Plus, Trash2, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '5491100000000';
const LOCAL_ADDRESS = import.meta.env.VITE_LOCAL_ADDRESS || 'Av. Corrientes 1234, Buenos Aires';
const ALIAS_MP = import.meta.env.VITE_ALIAS_MP || 'claros.javier';

type DeliveryMethod = 'moto' | 'correo' | 'local';

interface DeliveryForm {
  name: string;
  address: string;
  locality: string;
  province: string;
  postalCode: string;
}

function formatPrice(n: number) {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n);
}

interface CartPageProps {
  onBack: () => void;
}

export default function CartPage({ onBack }: CartPageProps) {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart();
  const [delivery, setDelivery] = useState<DeliveryMethod>('local');
  const [form, setForm] = useState<DeliveryForm>({ name: '', address: '', locality: '', province: '', postalCode: '' });
  const [formErrors, setFormErrors] = useState<Partial<DeliveryForm>>({});

  const deliveryLabels: Record<DeliveryMethod, string> = {
    moto: 'Envío en moto',
    correo: 'Correo',
    local: 'Retiro en local',
  };

  const validate = () => {
    if (delivery === 'local') return true;
    const errors: Partial<DeliveryForm> = {};
    if (!form.name.trim()) errors.name = 'Requerido';
    if (!form.address.trim()) errors.address = 'Requerido';
    if (!form.locality.trim()) errors.locality = 'Requerido';
    if (!form.province.trim()) errors.province = 'Requerido';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const buildTicket = () => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });

    let ticket = `╔══════════════════════════════╗\n`;
    ticket += `       CLAROS IMPORTADOS\n`;
    ticket += `        Pedido de Compra\n`;
    ticket += `   ${dateStr} - ${timeStr}\n`;
    ticket += `╚══════════════════════════════╝\n\n`;

    ticket += `👤 *DATOS DEL CLIENTE*\n`;
    if (delivery === 'local') {
      ticket += `Nombre: No especificado\n`;
    } else {
      ticket += `Nombre: ${form.name}\n`;
    }
    ticket += `\n`;

    ticket += `🚚 *MÉTODO DE ENTREGA*\n`;
    if (delivery === 'local') {
      ticket += `Retiro en local\n`;
      ticket += `📍 ${LOCAL_ADDRESS}\n`;
    } else {
      ticket += `${deliveryLabels[delivery]}\n`;
      ticket += `📍 ${form.address}, ${form.locality}, ${form.province}`;
      if (form.postalCode) ticket += ` (CP: ${form.postalCode})`;
      ticket += '\n';
    }
    ticket += `\n`;

    ticket += `🛍️ *DETALLE DEL PEDIDO*\n`;
    ticket += `──────────────────────────────\n`;
    items.forEach(item => {
      const subtotal = item.quantity * item.unitPrice;
      ticket += `• ${item.quantity}x ${item.label} — ${item.product.name}\n`;
      ticket += `  ${formatPrice(item.unitPrice)} c/u = *${formatPrice(subtotal)}*\n`;
    });
    ticket += `──────────────────────────────\n`;
    ticket += `\n`;

    ticket += `💰 *TOTAL A PAGAR: ${formatPrice(totalPrice)}*\n\n`;

    ticket += `💳 *FORMA DE PAGO*\n`;
    ticket += `Transferencia / Mercado Pago\n`;
    ticket += `Alias: *${ALIAS_MP}*\n\n`;

    ticket += `📌 Una vez confirmado el stock, te envío los datos de pago.\n\n`;
    ticket += `¡Gracias por elegir Claros Importados! 🙌`;

    return ticket;
  };

  const handleCheckout = () => {
    if (!validate()) return;
    const ticket = buildTicket();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(ticket)}`;
    window.open(url, '_blank');
    clearCart();
    onBack();
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <button onClick={onBack} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-8 transition-colors">
            <ArrowLeft size={16} /> Volver al catálogo
          </button>
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-50 rounded-2xl mb-4">
              <Package size={28} className="text-amber-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Tu carrito está vacío</h2>
            <p className="text-gray-500 text-sm mb-6">Agregá productos desde el catálogo para comenzar tu pedido.</p>
            <button
              onClick={onBack}
              className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors"
            >
              Ver catálogo
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={onBack} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors">
          <ArrowLeft size={16} /> Volver al catálogo
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">Carrito de compras</h1>

        <div className="space-y-5">
          {/* Delivery selector */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Truck size={18} className="text-amber-500" />
              Método de entrega
            </h2>
            <div className="relative">
              <select
                value={delivery}
                onChange={e => setDelivery(e.target.value as DeliveryMethod)}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent cursor-pointer pr-10"
              >
                <option value="local">Retiro en local</option>
                <option value="moto">Envío en moto</option>
                <option value="correo">Envío por correo</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            {/* Local address */}
            {delivery === 'local' && (
              <div className="mt-4 flex items-start gap-3 bg-amber-50 border border-amber-100 rounded-xl p-4">
                <MapPin size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-amber-700 mb-0.5">Dirección del local</p>
                  <p className="text-sm text-amber-800">{LOCAL_ADDRESS}</p>
                </div>
              </div>
            )}

            {/* Delivery form */}
            {(delivery === 'moto' || delivery === 'correo') && (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Nombre completo *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setFormErrors(fe => ({ ...fe, name: undefined })); }}
                    placeholder="Ej: María González"
                    className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition ${formErrors.name ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                  />
                  {formErrors.name && <p className="text-xs text-red-500 mt-1">{formErrors.name}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Dirección *</label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={e => { setForm(f => ({ ...f, address: e.target.value })); setFormErrors(fe => ({ ...fe, address: undefined })); }}
                    placeholder="Ej: Av. Corrientes 1234, Piso 2"
                    className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition ${formErrors.address ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                  />
                  {formErrors.address && <p className="text-xs text-red-500 mt-1">{formErrors.address}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Localidad *</label>
                  <input
                    type="text"
                    value={form.locality}
                    onChange={e => { setForm(f => ({ ...f, locality: e.target.value })); setFormErrors(fe => ({ ...fe, locality: undefined })); }}
                    placeholder="Ej: Rosario"
                    className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition ${formErrors.locality ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                  />
                  {formErrors.locality && <p className="text-xs text-red-500 mt-1">{formErrors.locality}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Provincia *</label>
                  <input
                    type="text"
                    value={form.province}
                    onChange={e => { setForm(f => ({ ...f, province: e.target.value })); setFormErrors(fe => ({ ...fe, province: undefined })); }}
                    placeholder="Ej: Santa Fe"
                    className={`w-full px-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition ${formErrors.province ? 'border-red-300 bg-red-50' : 'border-gray-200'}`}
                  />
                  {formErrors.province && <p className="text-xs text-red-500 mt-1">{formErrors.province}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Código postal <span className="font-normal text-gray-400">(opcional)</span></label>
                  <input
                    type="text"
                    value={form.postalCode}
                    onChange={e => setForm(f => ({ ...f, postalCode: e.target.value }))}
                    placeholder="Ej: 2000"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Items */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-50">
              <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                <Package size={18} className="text-amber-500" />
                Productos seleccionados
              </h2>
            </div>
            <div className="divide-y divide-gray-50">
              {items.map(item => (
                <div key={`${item.product._id}-${item.type}`} className="p-4 flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{item.product.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{item.label} — {formatPrice(item.unitPrice)} c/u</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.product._id, item.type, item.quantity - 1)}
                      className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-6 text-center text-sm font-bold text-gray-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product._id, item.type, item.quantity + 1)}
                      className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <div className="text-right min-w-[80px]">
                    <p className="text-sm font-bold text-gray-900">{formatPrice(item.quantity * item.unitPrice)}</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.product._id, item.type)}
                    className="text-gray-300 hover:text-red-400 transition-colors p-1"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-gray-50 p-5 border-t border-gray-100">
              <div className="flex items-center justify-between text-base font-bold text-gray-900">
                <span>Total</span>
                <span className="text-amber-600 text-lg">{formatPrice(totalPrice)}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">* No incluye costo de envío</p>
            </div>
          </div>

          {/* Payment info */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="font-semibold text-gray-900 mb-3 text-sm">Forma de pago</h2>
            <p className="text-sm text-gray-500">Transferencia bancaria o Mercado Pago</p>
            <p className="text-sm text-gray-700 mt-1 font-medium">Alias: <span className="font-bold text-amber-600">{ALIAS_MP}</span></p>
          </div>

          {/* CTA */}
          <button
            onClick={handleCheckout}
            className="w-full flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white px-6 py-4 rounded-2xl text-base font-bold transition-colors shadow-lg shadow-emerald-200"
          >
            <MessageCircle size={20} />
            Confirmar pedido por WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
