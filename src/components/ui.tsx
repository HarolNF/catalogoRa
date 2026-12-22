import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { catalogLineName, productSlug, type InvestmentProduct } from '../data/investmentCatalog';

export const frame = 'mx-auto w-full max-w-[1240px] px-5 sm:px-8';
export const sectionTitle = 'text-[1.65rem] sm:text-4xl';
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-5 text-[0.95rem] font-semibold transition-colors';
export const whiteButton = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-white px-5 text-[0.95rem] font-semibold text-navy hover:bg-white/85';
export const primaryButton = `${button} bg-brand text-white hover:bg-brand-dark`;
export const whatsappButton = `${button} bg-whatsapp text-white hover:bg-[#0f6338]`;
export const outlineButton = `${button} border border-line bg-white text-ink hover:border-brand hover:text-brand`;
export const textLink = 'inline-flex min-h-11 items-center font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand';

export function WhatsAppIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 1.8A8.2 8.2 0 0 1 12 20.2c-1.5 0-2.9-.4-4.2-1.1l-.4-.2-2.8.7.8-2.8-.2-.4A8.2 8.2 0 0 1 12 3.8ZM8.9 7.5c-.3-.1-.6-.1-.8.1-.5.4-.9 1.1-.9 1.8 0 1.1.7 2.3 1.4 3.2 1.2 1.6 2.8 2.8 4.7 3.5 1.3.5 2.4.4 3.1-.3.4-.4.6-1 .5-1.4 0-.2-.2-.3-.5-.4l-1.8-.9c-.3-.1-.5-.1-.7.2l-.8.9c-.1.2-.3.2-.6.1a7 7 0 0 1-3.2-2.8c-.1-.2-.1-.4.1-.6l.6-.7c.2-.2.3-.5.2-.7l-.8-1.8c-.1-.2-.3-.2-.5-.2Z" />
    </svg>
  );
}

export function Logo({ white = false }: { white?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 sm:gap-3">
      <img src={`images/sitio/logo-simbolo${white ? '-blanco' : ''}.svg`} alt="" width={35} height={40} className="h-9 w-auto sm:h-10" />
      <img src={`images/sitio/logo-texto-${white ? 'blanco' : 'azul'}.webp`} alt="Investment Capital" width={667} height={130} className="h-[25px] w-auto sm:h-[29px]" />
    </span>
  );
}

export function Photo({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failedSrc, setFailedSrc] = useState('');
  if (failedSrc === src) {
    return (
      <div role="img" aria-label={alt || 'Imagen no disponible'} className={`grid place-items-center bg-mist text-muted ${className}`}>
        <ImageOff size={24} aria-hidden="true" />
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailedSrc(src)} />;
}

export function ProductCard({ product, showLine = true }: { product: InvestmentProduct; showLine?: boolean }) {
  return (
    <a href={`#/producto/${productSlug(product)}`} className="group block min-w-0 rounded-md">
      <div className="aspect-square overflow-hidden rounded-md bg-mist p-3 sm:p-5">
        <Photo src={product.image} alt="" className="size-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.04]" />
      </div>
      <h3 className="mt-3 text-[0.95rem] leading-snug font-semibold group-hover:text-brand sm:text-base">{product.name}</h3>
      <p className="mt-1 text-sm text-muted">{showLine ? catalogLineName(product.line) : product.reference ? `Ref. ${product.reference}` : 'Ver detalles'}</p>
    </a>
  );
}
