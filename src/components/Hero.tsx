import { useEffect, useState } from 'react';
import { whatsappHref } from '../data/company';
import { WhatsAppIcon, frame, primaryButton, whiteButton } from './ui';

/** Cada foto tiene una versión para escritorio y otra con el sufijo -movil, en public/images/sitio. */
const slides = [
  { image: 'portada-taller', label: 'Taller de confección' },
  { image: 'portada-conos', label: 'Conos de hilo en planta' },
  { image: 'portada-hilos', label: 'Acabado de prendas' },
];
const SLIDE_MS = 6000;

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => setCurrent((index) => (index + 1) % slides.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [current]);

  return (
    <section className="on-dark relative isolate flex min-h-[min(34rem,calc(100svh-7rem))] items-end overflow-hidden bg-navy text-white lg:min-h-[37rem] lg:items-center">
      {slides.map(({ image }, index) => (
        <picture key={image}>
          <source media="(max-width: 640px)" srcSet={`images/sitio/${image}-movil.webp`} />
          <img src={`images/sitio/${image}.webp`} alt="" fetchPriority={index === 0 ? 'high' : 'low'} className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-1000 ${index === current ? 'opacity-100' : 'opacity-0'}`} />
        </picture>
      ))}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/80 to-navy/20 lg:bg-linear-to-r lg:via-navy/75 lg:to-navy/10" />
      <div className={`${frame} pt-32 pb-5 lg:pt-20 lg:pb-10`}>
        <h1 className="max-w-[15ch] text-[2.3rem] leading-[1.06] sm:text-5xl lg:text-[3.6rem]">Uniformes Textiles con la marca de tu empresa</h1>
        <p className="mt-4 max-w-[46ch] text-[1.05rem] leading-relaxed text-white/90 sm:text-lg">Confeccionamos ropa de trabajo, gorros publicitarios y accesorios para empresas de Lima y provincias.</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a href="#/productos" className={primaryButton}>Ver catálogo</a>
          <a href={whatsappHref()} target="_blank" rel="noreferrer" className={whiteButton}><WhatsAppIcon /> Solicitar cotización</a>
        </div>
        <div role="group" aria-label="Fotos de portada" className="mt-4 -ml-2 flex items-center lg:mt-8">
          {slides.map(({ image, label }, index) => (
            <button key={image} type="button" aria-label={`Foto ${index + 1}: ${label}`} aria-current={index === current} onClick={() => setCurrent(index)} className="group grid h-11 w-12 place-items-center">
              <span className={`h-1 w-8 rounded-full transition-colors ${index === current ? 'bg-white' : 'bg-white/40 group-hover:bg-white/70'}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
