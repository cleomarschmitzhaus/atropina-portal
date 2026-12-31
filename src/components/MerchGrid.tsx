'use client';

import { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ExternalLink, MessageCircle, ShoppingBag, X, ZoomIn } from 'lucide-react';
import { SOCIAL_LINKS, getMerchWhatsappUrl } from '@/lib/constants';
import { AUDIO_WORKER_URL, extractDriveId, getDriveStreamUrl } from '@/lib/drive';
import { fetchMerchItems } from '@/lib/merch';
import type { MerchItem } from '@/types';

function getFallbackImageUrl(url: string): string | null {
  if (!url || url.startsWith(AUDIO_WORKER_URL)) return null;
  const fileId = extractDriveId(url);
  return fileId ? getDriveStreamUrl(fileId) : null;
}

interface MerchImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

function MerchImage({ src, alt, className, priority }: MerchImageProps) {
  const [fallbackMap, setFallbackMap] = useState<Record<string, string>>({});
  const effectiveSrc = fallbackMap[src] || src;

  const handleError = () => {
    if (fallbackMap[src]) return;
    const fallbackUrl = getFallbackImageUrl(src);
    if (fallbackUrl && fallbackUrl !== effectiveSrc) {
      setFallbackMap((prev) => ({ ...prev, [src]: fallbackUrl }));
    }
  };

  return (
    <Image
      src={effectiveSrc}
      alt={alt}
      fill
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
      priority={priority}
    />
  );
}

const APPAREL_CATEGORIES = new Set(['Camiseta', 'Manga Longa', 'Moletom']);

function getImageLabel(item: MerchItem, index: number): string {
  if (item.images.length === 2 && item.category && APPAREL_CATEGORIES.has(item.category)) {
    return index === 0 ? 'Frente' : 'Costas';
  }
  return `Foto ${index + 1}`;
}

interface MerchCardProps {
  item: MerchItem;
  onOpenLightbox: (item: MerchItem, activeIndex: number) => void;
}

function MerchCard({ item, onOpenLightbox }: MerchCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultiple = item.images.length > 1;
  const currentImage = item.images[activeIndex] || item.images[0];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % item.images.length);
  };

  return (
    <article className="flex flex-col bg-[#0f0f0f]/60 border border-[#1a1a1a] hover:border-[#8b0000]/70 hover:shadow-[0_0_25px_rgba(139,0,0,0.2)] transition-all duration-300 rounded-sm overflow-hidden group">
      {/* Área da Imagem em cores reais */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenLightbox(item, activeIndex)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenLightbox(item, activeIndex);
          }
        }}
        aria-label={`Ampliar foto de ${item.name}`}
        className="relative aspect-square w-full overflow-hidden bg-[#050505] cursor-pointer"
      >
        <MerchImage
          src={currentImage}
          alt={`${item.name} — ${getImageLabel(item, activeIndex)}`}
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badge de categoria */}
        {item.category && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-black/80 border border-[#8b0000]/70 text-[#c8ff00] font-mono text-[10px] uppercase tracking-widest">
            {item.category}
          </span>
        )}

        {/* Indicador de zoom */}
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 z-10 p-1.5 bg-black/75 border border-[#262626] text-[#c8ff00]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <ZoomIn size={16} />
        </span>

        {/* Setas de navegação quando há múltiplas fotos */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Foto anterior de ${item.name}`}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-1.5 bg-black/80 border border-[#262626] hover:border-[#c8ff00] text-[#c8ff00] transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Próxima foto de ${item.name}`}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-1.5 bg-black/80 border border-[#262626] hover:border-[#c8ff00] text-[#c8ff00] transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>

            {/* Indicadores rápidos na base da foto */}
            <div
              className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 bg-black/80 border border-[#1e1e1e] p-1"
              onClick={(e) => e.stopPropagation()}
            >
              {item.images.map((imgUrl, idx) => (
                <button
                  key={`${item.id}-tab-${imgUrl}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ver ${getImageLabel(item, idx)} de ${item.name}`}
                  className={`px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-[#8b0000] text-white'
                      : 'text-[#c8ff00]/70 hover:text-[#c8ff00]'
                  }`}
                >
                  {getImageLabel(item, idx)}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Rodapé do Card */}
      <div className="flex flex-col flex-grow justify-between gap-4 p-5 border-t border-[#1a1a1a]">
        <h3 className="font-heading text-2xl text-[#c8ff00] uppercase tracking-wider leading-snug">
          {item.name}
        </h3>

        <div className="flex flex-col gap-2">
          <a
            href={SOCIAL_LINKS.merch}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#8b0000] hover:bg-[#b91c1c] text-white font-heading text-sm sm:text-base tracking-wider sm:tracking-widest uppercase px-3 sm:px-4 py-3 border border-transparent hover:border-[#c8ff00]/40 transition-all duration-300"
          >
            <ShoppingBag size={16} className="shrink-0" />
            <span>Instagram da Lado B Store</span>
            <ExternalLink size={14} className="shrink-0 opacity-80" />
          </a>

          <a
            href={getMerchWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#15803d] hover:bg-[#16a34a] text-white border border-[#25D366]/40 hover:border-[#25D366] font-heading text-sm sm:text-base tracking-wider sm:tracking-widest uppercase px-3 sm:px-4 py-3 transition-all duration-300"
          >
            <MessageCircle size={16} className="shrink-0" />
            <span>WhatsApp da Lado B Store</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function MerchShowcase() {
  const [items, setItems] = useState<MerchItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxState, setLightboxState] = useState<{ item: MerchItem; index: number } | null>(null);

  useEffect(() => {
    let isMounted = true;
    fetchMerchItems()
      .then((data) => {
        if (isMounted) {
          setItems(data);
        }
      })
      .catch((error) => {
        console.error('Erro ao exibir catálogo de merch:', error);
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const closeLightbox = useCallback(() => setLightboxState(null), []);

  const prevLightboxImage = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev || prev.item.images.length <= 1) return prev;
      return {
        ...prev,
        index: (prev.index - 1 + prev.item.images.length) % prev.item.images.length,
      };
    });
  }, []);

  const nextLightboxImage = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev || prev.item.images.length <= 1) return prev;
      return {
        ...prev,
        index: (prev.index + 1) % prev.item.images.length,
      };
    });
  }, []);

  useEffect(() => {
    if (!lightboxState) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightboxImage();
      if (e.key === 'ArrowRight') nextLightboxImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxState, closeLightbox, prevLightboxImage, nextLightboxImage]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#8b0000]" />
        <p className="font-mono text-xs uppercase tracking-widest text-[#c8ff00]/70">
          Carregando catálogo oficial...
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-[#0f0f0f]/60 border border-[#1a1a1a] p-10 md:p-14 text-center rounded-sm">
        <p className="text-[#c8ff00]/80 font-body text-base md:text-lg mb-6 max-w-xl mx-auto">
          Não foi possível carregar os itens do catálogo neste momento. Você pode conferir todos os produtos disponíveis diretamente na nossa loja parceira.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={SOCIAL_LINKS.merch}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#8b0000] hover:bg-[#b91c1c] text-white font-heading text-sm sm:text-lg tracking-wider sm:tracking-widest uppercase px-4 sm:px-8 py-3.5 transition-all duration-300"
          >
            <ShoppingBag size={18} className="shrink-0" />
            <span>Instagram da Lado B Store</span>
            <ExternalLink size={16} className="shrink-0" />
          </a>

          <a
            href={getMerchWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#15803d] hover:bg-[#16a34a] text-white border border-[#25D366]/40 hover:border-[#25D366] font-heading text-sm sm:text-lg tracking-wider sm:tracking-widest uppercase px-4 sm:px-8 py-3.5 transition-all duration-300"
          >
            <MessageCircle size={18} className="shrink-0" />
            <span>WhatsApp da Lado B Store</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <MerchCard
            key={item.id}
            item={item}
            onOpenLightbox={(selectedItem, activeIndex) =>
              setLightboxState({ item: selectedItem, index: activeIndex })
            }
          />
        ))}
      </div>

      {/* Lightbox em tela cheia */}
      {lightboxState &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 999999 }}
            className="flex flex-col items-center justify-center bg-black/95 p-4"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 999999 }}
              className="text-[#c8ff00] bg-[#0a0a0a]/90 p-3 border border-[#333] hover:border-[#c8ff00] transition-all flex items-center gap-2 cursor-pointer"
              aria-label="Fechar"
            >
              <span className="font-heading tracking-widest text-lg hidden sm:block">FECHAR</span>
              <X size={22} />
            </button>

            <div
              className="relative w-full max-w-4xl flex flex-col gap-4 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[68vh] sm:h-[72vh] border border-[#1a1a1a] bg-[#050505]">
                <MerchImage
                  src={lightboxState.item.images[lightboxState.index]}
                  alt={`${lightboxState.item.name} — ${getImageLabel(lightboxState.item, lightboxState.index)}`}
                  className="object-contain p-2"
                  priority
                />

                {lightboxState.item.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevLightboxImage}
                      aria-label="Foto anterior"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/85 border border-[#333] hover:border-[#c8ff00] text-[#c8ff00] transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button
                      type="button"
                      onClick={nextLightboxImage}
                      aria-label="Próxima foto"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/85 border border-[#333] hover:border-[#c8ff00] text-[#c8ff00] transition-colors cursor-pointer"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0a0a0a] border border-[#1a1a1a] px-5 py-4">
                <div className="text-center sm:text-left">
                  <h4 className="font-heading text-2xl text-[#c8ff00] uppercase tracking-wider">
                    {lightboxState.item.name}
                  </h4>
                  {lightboxState.item.images.length > 1 && (
                    <p className="font-mono text-xs text-[#c8ff00]/70 uppercase tracking-widest mt-0.5">
                      {getImageLabel(lightboxState.item, lightboxState.index)} ({lightboxState.index + 1}/
                      {lightboxState.item.images.length})
                    </p>
                  )}
                </div>

                <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-2.5">
                  <a
                    href={SOCIAL_LINKS.merch}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#8b0000] hover:bg-[#b91c1c] text-white font-heading text-sm sm:text-base tracking-wider sm:tracking-widest uppercase px-4 sm:px-6 py-3 transition-colors"
                  >
                    <ShoppingBag size={16} className="shrink-0" />
                    <span>Instagram da Lado B Store</span>
                    <ExternalLink size={14} className="shrink-0" />
                  </a>

                  <a
                    href={getMerchWhatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap bg-[#15803d] hover:bg-[#16a34a] text-white border border-[#25D366]/40 hover:border-[#25D366] font-heading text-sm sm:text-base tracking-wider sm:tracking-widest uppercase px-4 sm:px-6 py-3 transition-colors"
                  >
                    <MessageCircle size={16} className="shrink-0" />
                    <span>WhatsApp da Lado B Store</span>
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
