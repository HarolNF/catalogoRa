import { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { BRAND_NAME, whatsappHref } from '../data/company';
import { CATALOG_CATEGORIES, PERSONALIZATION, SAFETY_ITEMS, filterInvestmentCatalog, type CatalogFilter } from '../data/investmentCatalog';
import { Photo, ProductCard, WhatsAppIcon, frame, outlineButton, whatsappButton } from './ui';

const serviceImages = ['bordado', 'estampado', 'hilos'];

function SafetyPanel() {
  return (
    <section className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
      <Photo src="images/sitio/epp.webp" alt="Botas, guantes, casco, lentes, orejeras y respirador" className="w-full" />
      <div>
        <h2 className="text-2xl sm:text-3xl">Equipo de protección para tu personal</h2>
        <ul className="mt-5 grid grid-cols-2 gap-x-6 border-t border-line">{SAFETY_ITEMS.map((item) => <li key={item} className="border-b border-line py-3 font-medium">{item}</li>)}</ul>
        <a href={whatsappHref(`Hola, ${BRAND_NAME}. Quisiera cotizar equipos de protección personal.`)} target="_blank" rel="noreferrer" className={`${whatsappButton} mt-6 w-full sm:w-auto`}><WhatsAppIcon /> Cotizar equipos</a>
      </div>
    </section>
  );
}

function Services() {
  return (
    <ul className="grid gap-8 md:grid-cols-3 md:gap-5">
      {PERSONALIZATION.map(({ name, description }, index) => (
        <li key={name}>
          <Photo src={`images/sitio/${serviceImages[index]}.webp`} alt="" className="aspect-[4/3] w-full rounded-md object-cover" />
          <h2 className="mt-4 text-xl">{name}</h2>
          <p className="mt-1.5 leading-relaxed text-muted">{description}</p>
        </li>
      ))}
    </ul>
  );
}

export default function CatalogPage({ line, query, onQuery }: { line: CatalogFilter; query: string; onQuery: (query: string) => void }) {
  const searchRef = useRef<HTMLInputElement>(null);
  const activeTab = useRef<HTMLAnchorElement>(null);
  const isGrid = line !== 'servicios' && line !== 'proteccion';
  const matches = isGrid ? filterInvestmentCatalog(line, query) : [];
  const title = line === 'all' ? 'Catálogo de productos' : CATALOG_CATEGORIES.find(({ id }) => id === line)?.name;

  // Mantiene visible la línea elegida en la fila desplazable del móvil.
  useEffect(() => {
    const tab = activeTab.current;
    const row = tab?.closest('ul');
    if (tab && row) row.scrollLeft = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
  }, [line]);

  return (
    <div className="pb-16 lg:pb-24">
      <div className={`${frame} pt-8 lg:pt-12`}>
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h1 className="text-[2rem] sm:text-5xl">{title}</h1>
          {isGrid && (
            <div className="relative lg:w-96">
              <Search size={19} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
              <input ref={searchRef} type="search" aria-label="Buscar en el catálogo" placeholder="Buscar: chaleco, drill, GP6" value={query} onChange={(event) => onQuery(event.target.value)} className="min-h-12 w-full rounded-md border border-[#8492a6] pr-12 pl-11 text-base placeholder:text-muted [&::-webkit-search-cancel-button]:appearance-none" />
              {query && <button type="button" aria-label="Limpiar búsqueda" onClick={() => { onQuery(''); searchRef.current?.focus(); }} className="absolute top-0.5 right-0.5 grid size-11 place-items-center text-muted hover:text-brand"><X size={18} aria-hidden="true" /></button>}
            </div>
          )}
        </div>
      </div>

      <nav aria-label="Líneas de productos" className="mt-5 lg:mt-8">
        <ul className="relative mx-auto flex max-w-[1240px] gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:px-8 lg:flex-wrap">
          {CATALOG_CATEGORIES.map(({ id, name }) => (
            <li key={id} className="shrink-0">
              <a ref={id === line ? activeTab : undefined} href={id === 'all' ? '#/productos' : `#/productos/${id}`} aria-current={id === line ? 'page' : undefined} className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-[0.95rem] font-medium whitespace-nowrap hover:border-brand hover:text-brand aria-[current=page]:border-navy aria-[current=page]:bg-navy aria-[current=page]:text-white">{name}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={`${frame} mt-6 lg:mt-8`}>
        {line === 'proteccion' && <SafetyPanel />}
        {line === 'servicios' && <Services />}
        {isGrid && (
          <>
            <p role="status" className="mb-4 text-sm text-muted">{matches.length} {matches.length === 1 ? 'producto' : 'productos'}</p>
            {matches.length ? (
              <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-y-10">
                {matches.map((product) => <ProductCard key={product.reference ?? product.name} product={product} showLine={line === 'all'} />)}
              </div>
            ) : (
              <div className="rounded-md bg-mist px-5 py-14 text-center">
                <h2 className="text-xl">No encontramos «{query}»</h2>
                <p className="mt-2 text-muted">Prueba con otro nombre o busca en todas las líneas.</p>
                <a href="#/productos" onClick={() => onQuery('')} className={`${outlineButton} mt-5`}>Ver todo el catálogo</a>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
