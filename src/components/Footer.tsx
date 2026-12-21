import { BRAND_NAME, COMPANY } from '../data/company';
import { PRODUCT_LINKS } from '../data/investmentCatalog';
import ContactDetails from './ContactDetails';
import { Logo, frame } from './ui';

const social = [
  { name: 'Facebook', href: COMPANY.social.facebook, path: 'M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8h1.9V2.4c-.3 0-1.5-.2-2.8-.2-2.9 0-4.9 1.8-4.9 5v2.3H7V13h3v9h4Z' },
  { name: 'TikTok', href: COMPANY.social.tiktok, path: 'M14.2 2h3.2a5 5 0 0 0 4.1 4.5v3.2a8.1 8.1 0 0 1-4.1-1.4v7.2a6.5 6.5 0 1 1-6.5-6.5h1.2v3.3h-1.2a3.2 3.2 0 1 0 3.3 3.2V2Z' },
  { name: 'Instagram', href: COMPANY.social.instagram, path: 'M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z' },
];

const link = 'inline-flex min-h-10 items-center text-white/85 hover:text-white hover:underline';
const title = 'mb-2 font-semibold';

export default function Footer() {
  return (
    <footer className="on-dark bg-navy text-white">
      <div className={`${frame} grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-[1.4fr_1.1fr_0.8fr_1.3fr] lg:py-16`}>
        <div className="col-span-2 lg:col-span-1">
          <Logo white />
          <p className="mt-5 max-w-[34ch] leading-relaxed text-white/85">Confección y personalización textil para empresas y equipos de trabajo.</p>
          <ul aria-label="Redes sociales" className="mt-5 flex gap-2.5">
            {social.map(({ name, href, path }) => {
              const icon = <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="currentColor"><path d={path} fillRule="evenodd" /></svg>;
              const circle = 'grid size-11 place-items-center rounded-full bg-white text-navy';
              // Sin enlace en company.ts, el icono se muestra pero no lleva a ninguna página.
              return (
                <li key={name}>
                  {href
                    ? <a href={href} target="_blank" rel="noreferrer" aria-label={name} className={`${circle} hover:bg-white/85`}>{icon}</a>
                    : <span role="img" aria-label={name} className={circle}>{icon}</span>}
                </li>
              );
            })}
          </ul>
        </div>
        <nav aria-label="Productos">
          <p className={title}>Productos</p>
          <ul>{PRODUCT_LINKS.map(({ id, name }) => <li key={id}><a href={`#/productos/${id}`} className={link}>{name}</a></li>)}</ul>
        </nav>
        <nav aria-label="Empresa">
          <p className={title}>Empresa</p>
          <ul>
            <li><a href="#/nosotros" className={link}>Nosotros</a></li>
            <li><a href="#/productos/servicios" className={link}>Personalización</a></li>
            <li><a href="#/contacto" className={link}>Contacto</a></li>
          </ul>
        </nav>
        <div className="col-span-2 lg:col-span-1"><ContactDetails dark /></div>
      </div>
      <div className="border-t border-white/15">
        <p className={`${frame} pt-5 pr-24 pb-[max(1.75rem,env(safe-area-inset-bottom))] text-sm text-white/75`}>© {new Date().getFullYear()} {BRAND_NAME}. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
