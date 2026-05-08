import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, X } from 'lucide-react';
import type { SanityImage } from '../types';
import { urlFor } from '../lib/sanity';

interface ImageGalleryProps {
  images: SanityImage[];
  productName: string;
}

export default function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [current, setCurrent] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const imgRef = useRef<HTMLDivElement>(null);

  const safeImages = images?.slice(0, 5) ?? [];

  useEffect(() => {
    setCurrent(0);
  }, [images]);

  const prev = () => setCurrent(c => (c - 1 + safeImages.length) % safeImages.length);
  const next = () => setCurrent(c => (c + 1) % safeImages.length);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  if (!safeImages.length) {
    return (
      <div className="w-full aspect-square bg-gray-100 rounded-xl flex items-center justify-center">
        <span className="text-gray-400 text-sm">Sin imagen</span>
      </div>
    );
  }

  const currentImg = safeImages[current];
  const imgUrl = urlFor(currentImg).width(600).height(600).fit('crop').url();
  const imgUrlLarge = urlFor(currentImg).width(1200).height(1200).fit('crop').url();

  return (
    <>
      <div className="w-full">
        {/* Main image */}
        <div
          ref={imgRef}
          className="relative w-full aspect-square bg-gray-50 rounded-xl overflow-hidden group cursor-zoom-in"
          onMouseMove={handleMouseMove}
          onClick={() => setZoomed(true)}
        >
          <img
            src={imgUrl}
            alt={`${productName} - imagen ${current + 1}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
          <button className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
            <ZoomIn size={16} className="text-gray-700" />
          </button>
          {safeImages.length > 1 && (
            <>
              <button
                onClick={e => { e.stopPropagation(); prev(); }}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-white"
              >
                <ChevronLeft size={16} className="text-gray-700" />
              </button>
              <button
                onClick={e => { e.stopPropagation(); next(); }}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-white"
              >
                <ChevronRight size={16} className="text-gray-700" />
              </button>
            </>
          )}
          {safeImages.length > 1 && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {safeImages.map((_, i) => (
                <button
                  key={i}
                  onClick={e => { e.stopPropagation(); setCurrent(i); }}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${i === current ? 'bg-white w-4' : 'bg-white/60'}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Thumbnails */}
        {safeImages.length > 1 && (
          <div className="flex gap-2 mt-2">
            {safeImages.map((img, i) => (
              <button
                key={img._key || i}
                onClick={() => setCurrent(i)}
                className={`w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                  i === current ? 'border-amber-500 shadow-sm' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={urlFor(img).width(96).height(96).fit('crop').url()}
                  alt={`thumb ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Zoom lightbox */}
      {zoomed && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setZoomed(false)}
        >
          <button className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
            <X size={20} className="text-white" />
          </button>
          <div
            className="relative max-w-4xl w-full max-h-[90vh] overflow-hidden rounded-xl"
            style={{ cursor: 'zoom-in' }}
            onClick={e => e.stopPropagation()}
          >
            <div
              className="w-full h-full overflow-hidden"
              style={{ height: '80vh' }}
            >
              <img
                src={imgUrlLarge}
                alt={productName}
                className="w-full h-full object-contain"
                style={{
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                }}
              />
            </div>
          </div>
          {safeImages.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {safeImages.map((_, i) => (
                <button
                  key={i}
                  onClick={e => { e.stopPropagation(); setCurrent(i); }}
                  className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-white w-6' : 'bg-white/40'}`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
