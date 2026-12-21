import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { COMPANY, phoneHref, whatsappHref } from '../data/company';
import { PRODUCT_LINKS } from '../data/investmentCatalog';
import { Logo, WhatsAppIcon, frame, outlineButton, primaryButton, whatsappButton } from './ui';

export default function Navbar({ path, page }: { path: string; page: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [linesOpen, setLinesOpen] = useState(false);
  const linesRef = useRef<HTMLDivElement>(null);
  const linesButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const inProducts = page === 'productos' || page === 'producto';

  useEffect(() => {
    setMenuOpen(false);
    setLinesOpen(false);
  }, [path]);

  useEffect(() => {
    if (!menuOpen && !linesOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      (menuOpen ? menuButton : linesButton).current?.focus();
      setMenuOpen(false);
      setLinesOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!linesRef.current?.contains(event.target as Node)) setLinesOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menuOpen, linesOpen]);

  // Con el menú móvil abierto, el fondo no se desplaza; al pasar a escritorio se cierra.
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia('(min-width: 64rem)');
    const close = () => setMenuOpen(false);
    document.body.style.overflow = 'hidden';
    desktop.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      desktop.removeEventListener('change', close);
    };
  }, [menuOpen]);

  const topLink = (active: boolean) =>
    `inline-flex h-[72px] items-center gap-1.5 border-b-[3px] pt-[3px] text-[0.95rem] font-semibold transition-colors ${active ? 'border-brand text-brand' : 'border-transparent hover:text-brand'}`;
  const mobileLink = 'flex min-h-13 items-center text-lg font-semibold aria-[current=page]:text-brand';

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className={`${frame} flex h-16 items-center justify-between gap-6 lg:h-[72px]`}>
        <a href="#/" className="flex min-h-11 items-center rounded-md" aria-label="Investment Capital, ir al inicio"><Logo /></a>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          <div
            ref={linesRef}
            className="relative flex items-center"
            onPointerEnter={(event) => { if (event.pointerType === 'mouse') setLinesOpen(true); }}
            onPointerLeave={(event) => { if (event.pointerType === 'mouse') setLinesOpen(false); }}
            onBlur={(event) => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setLinesOpen(false); }}
          >
            <a href="#/productos" onClick={() => setLinesOpen(false)} aria-current={path === 'productos' ? 'page' : undefined} className={topLink(inProducts)}>Productos</a>
            <button ref={linesButton} type="button" aria-expanded={linesOpen} aria-controls="menu-lineas" aria-label="Ver líneas de productos" onClick={() => setLinesOpen(!linesOpen)} className="-mr-2 grid h-11 w-8 place-items-center rounded-md hover:text-brand">
              <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${linesOpen ? 'rotate-180' : ''}`} />
            </button>
            <div id="menu-lineas" hidden={!linesOpen} className="absolute top-full left-[-1.25rem] w-72 rounded-b-md border border-line bg-white py-2 shadow-lg">
              {PRODUCT_LINKS.map(({ id, name }) => (
                <a key={id} href={`#/productos/${id}`} className="flex min-h-11 items-center px-5 text-[0.95rem] hover:bg-mist hover:text-brand">{name}</a>
              ))}
              <a href="#/productos" className="mt-1 flex min-h-11 items-center border-t border-line px-5 pt-1 text-[0.95rem] font-semibold text-brand hover:underline">Ver todo el catálogo</a>
            </div>
          </div>
          <a href="#/nosotros" aria-current={page === 'nosotros' ? 'page' : undefined} className={topLink(page === 'nosotros')}>Nosotros</a>
          <a href="#/contacto" aria-current={page === 'contacto' ? 'page' : undefined} className={topLink(page === 'contacto')}>Contacto</a>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href={phoneHref(COMPANY.phones[0])} className="inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold hover:text-brand">
            <Phone size={17} aria-hidden="true" className="text-brand" /> {COMPANY.phones[0]}
          </a>
          <a href={whatsappHref()} target="_blank" rel="noreferrer" className={primaryButton}>Cotizar</a>
        </div>

        <button ref={menuButton} type="button" aria-expanded={menuOpen} aria-controls="menu-movil" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMenuOpen(!menuOpen)} className="-mr-2.5 grid size-11 place-items-center rounded-md lg:hidden">
          {menuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </div>

      <nav id="menu-movil" aria-label="Menú móvil" hidden={!menuOpen} className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white px-5 pt-2 pb-8 sm:px-8 lg:hidden">
        <a href="#/productos" aria-current={path === 'productos' ? 'page' : undefined} className={mobileLink}>Todos los productos</a>
        <ul className="mb-2 border-l-2 border-line pl-4">
          {PRODUCT_LINKS.map(({ id, name }) => (
            <li key={id}><a href={`#/productos/${id}`} aria-current={path === `productos/${id}` ? 'page' : undefined} className="flex min-h-11 items-center aria-[current=page]:font-semibold aria-[current=page]:text-brand">{name}</a></li>
          ))}
        </ul>
        <a href="#/nosotros" aria-current={page === 'nosotros' ? 'page' : undefined} className={`${mobileLink} border-t border-line`}>Nosotros</a>
        <a href="#/contacto" aria-current={page === 'contacto' ? 'page' : undefined} className={`${mobileLink} border-y border-line`}>Contacto</a>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={whatsappHref()} target="_blank" rel="noreferrer" className={whatsappButton}><WhatsAppIcon /> Cotizar por WhatsApp</a>
          <a href={phoneHref(COMPANY.phones[0])} className={outlineButton}><Phone size={18} aria-hidden="true" /> {COMPANY.phones[0]}</a>
        </div>
      </nav>
    </header>
  );
}
