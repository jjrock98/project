import { useEffect, useState } from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import type { ContactInfo } from '../types';
import { sanityClient, CONTACT_QUERY } from '../lib/sanity';

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '5491100000000';

export default function ContactsPage() {
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    sanityClient
      .fetch<ContactInfo>(CONTACT_QUERY)
      .then(data => {
        setContact(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const whatsappNumber = contact?.whatsappNumber || WHATSAPP_NUMBER;

  const handleWhatsApp = () => {
    const msg = `Hola! Me comunico desde el sitio web de Claros Importados. Quisiera obtener más información.`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Contacto</h1>
          <p className="text-gray-500 text-sm">Estamos para ayudarte en lo que necesites</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Info card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-semibold text-gray-900 mb-4 text-base">Información del local</h2>

            {loading ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-4 bg-gray-100 rounded w-3/4" />
                <div className="h-4 bg-gray-100 rounded w-1/2" />
                <div className="h-16 bg-gray-100 rounded" />
              </div>
            ) : (
              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={17} className="text-amber-500" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Dirección</p>
                    <p className="text-sm text-gray-800">{contact?.address || 'Dirección no configurada'}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone size={17} className="text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">WhatsApp</p>
                    <p className="text-sm text-gray-800">+{whatsappNumber}</p>
                  </div>
                </div>

                {/* Description */}
                {contact?.description && (
                  <div className="mt-4 pt-4 border-t border-gray-50">
                    <p className="text-sm text-gray-500 leading-relaxed">{contact.description}</p>
                  </div>
                )}
              </div>
            )}

            {/* WhatsApp CTA */}
            <button
              onClick={handleWhatsApp}
              className="mt-6 w-full flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors shadow-sm"
            >
              <MessageCircle size={18} />
              Contactar por WhatsApp
            </button>
          </div>

          {/* Map */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            {contact?.mapsEmbedUrl ? (
              <iframe
                src={contact.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ minHeight: '320px', border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación del local"
              />
            ) : (
              <div className="flex items-center justify-center h-80 bg-gray-50">
                <div className="text-center">
                  <MapPin size={32} className="text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">Mapa no configurado</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
