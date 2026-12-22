import { CLIENTS } from '../data/clients';
import { BRAND_NAME, whatsappHref } from '../data/company';
import { PRODUCT_LINKS } from '../data/investmentCatalog';
import Hero from './Hero';
import { Photo, WhatsAppIcon, frame, sectionTitle, textLink, whiteButton } from './ui';

/** Copias de la lista de logos para que la cinta no muestre huecos. Debe ser un número par. */
const CLIENT_COPIES = 4;
const sectors = [
  { name: 'Industria y construcción', text: 'Camisas, chalecos de alta visibilidad, casacas y mamelucos.', image: 'sector-industria', line: 'uniformes-industriales', position: 'object-center' },
  { name: 'Agroindustria', text: 'Prendas de campo y sombreros con cubrenuca para trabajar al sol.', image: 'sector-agroindustria', line: 'uniformes-agroindustriales', position: 'object-center' },
  { name: 'Campañas y eventos', text: 'Gorros, viseras y sombreros con el logo de tu marca.', image: 'sector-campanas', line: 'gorros-publicitarios', position: 'object-[50%_65%]' },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section aria-labelledby="lineas" className={`${frame} py-14 lg:py-20`}>
        <h2 id="lineas" className={sectionTitle}>Líneas de productos</h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-8 sm:gap-x-5 md:grid-cols-5">
          {PRODUCT_LINKS.map(({ id, name, cover }) => (
            <li key={id} className="group/li last:odd:col-span-2 md:last:odd:col-span-1">
              <a href={`#/productos/${id}`} className="group block rounded-md">
                <div className="aspect-square rounded-md bg-mist p-4 group-last/li:group-odd/li:aspect-[2/1] md:group-last/li:group-odd/li:aspect-square lg:p-6">
                  <Photo src={cover} alt="" className="size-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.04]" />
                </div>
                <span className="mt-3 block leading-snug font-semibold group-hover:text-brand">{name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sectores" className="bg-mist py-14 lg:py-20">
        <div className={frame}>
          <h2 id="sectores" className={sectionTitle}>Sectores que atendemos</h2>
          <ul className="mt-6 grid gap-7 sm:mt-8 md:grid-cols-3 md:gap-5">
            {sectors.map(({ name, text, image, line, position }) => (
              <li key={name}>
                <a href={`#/productos/${line}`} className="group block rounded-md">
                  <div className="overflow-hidden rounded-md"><Photo src={`images/sitio/${image}.webp`} alt="" className={`aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${position}`} /></div>
                  <h3 className="mt-4 text-lg font-semibold group-hover:text-brand">{name}</h3>
                  <p className="mt-1 leading-relaxed text-muted">{text}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="empresas" className="border-b border-line">
        <div className={`${frame} grid grid-cols-1 items-center gap-8 py-12 lg:grid-cols-[1fr_2.1fr] lg:gap-12 lg:py-16`}>
          <h2 id="empresas" className="text-[1.65rem] sm:text-3xl">Empresas que confían en nuestros productos</h2>
          <div className="marquee overflow-hidden">
            <div className="marquee-track flex w-max">
              {Array.from({ length: CLIENT_COPIES }, (_, copy) => (
                <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0">
                  {CLIENTS.map(({ name, image }) => (
                    <li key={name} className="flex w-44 flex-col items-center gap-3 border-l border-line px-5 text-center sm:w-60 sm:px-8">
                      <Photo src={`images/clientes/${image}.webp`} alt="" eager className="h-14 w-full object-contain sm:h-[4.5rem]" />
                      <span className="text-sm leading-snug font-medium text-muted">{name}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="taller" className={`${frame} grid items-center gap-8 py-14 md:grid-cols-2 md:gap-14 lg:py-20`}>
        <div className="md:order-2"><Photo src="images/sitio/hilos.webp" alt="Conos de hilo de distintos colores" className="aspect-[3/2] w-full rounded-md object-cover" /></div>
        <div>
          <h2 id="taller" className={sectionTitle}>Del corte al bordado, cuidamos cada etapa</h2>
          <p className="mt-4 max-w-[50ch] leading-relaxed text-muted">En {BRAND_NAME} confeccionamos la prenda y aplicamos tu logo con bordado, estampado o sublimado, según la tela y el uso que le darás.</p>
          <a href="#/nosotros" className={`${textLink} mt-3`}>Conoce cómo trabajamos</a>
        </div>
      </section>

      <section aria-labelledby="pedidos" className="on-dark relative isolate overflow-hidden bg-brand text-white">
        <Photo src="images/sitio/costura.webp" alt="" className="h-56 w-full object-cover md:absolute md:inset-y-0 md:left-0 md:-z-20 md:h-full md:w-3/5" />
        <div className="absolute inset-y-0 left-0 -z-10 hidden w-[calc(60%+1px)] bg-linear-to-r from-brand/10 via-brand/40 to-brand md:block" />
        <div className={`${frame} grid py-10 md:grid-cols-2 md:py-20 lg:py-24`}>
          <div className="md:col-start-2 md:pl-10">
            <h2 id="pedidos" className={sectionTitle}>Atendemos pedidos en todo el Perú</h2>
            <p className="mt-3 max-w-[42ch] text-[1.05rem] leading-relaxed">Dinos qué prendas necesitas y la cantidad, y te preparamos una cotización.</p>
            <a href={whatsappHref()} target="_blank" rel="noreferrer" className={`${whiteButton} mt-6 w-full sm:w-auto`}><WhatsAppIcon /> Cotiza tu pedido</a>
          </div>
        </div>
      </section>
    </>
  );
}
