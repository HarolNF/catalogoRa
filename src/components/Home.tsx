import { BRAND_NAME, whatsappHref } from '../data/company';
import { INVESTMENT_PRODUCTS, PRODUCT_LINKS } from '../data/investmentCatalog';
import { Photo, ProductCard, WhatsAppIcon, frame, primaryButton, sectionTitle, textLink } from './ui';

const featured = ['CTI', 'GP6', 'MAM', 'MOC'];
const sectors = [
  { name: 'Industria y construcción', text: 'Camisas, chalecos de alta visibilidad, casacas y mamelucos.', image: 'sector-industria', line: 'uniformes-industriales', position: 'object-center' },
  { name: 'Agroindustria', text: 'Prendas de campo y sombreros con cubrenuca para trabajar al sol.', image: 'sector-agroindustria', line: 'uniformes-agroindustriales', position: 'object-center' },
  { name: 'Campañas y eventos', text: 'Gorros, viseras y sombreros con el logo de tu marca.', image: 'sector-campanas', line: 'gorros-publicitarios', position: 'object-[50%_65%]' },
];

export default function Home() {
  return (
    <>
      <section className="on-dark relative isolate flex min-h-[min(34rem,calc(100svh-7rem))] items-end overflow-hidden bg-navy text-white lg:min-h-[37rem] lg:items-center">
        <picture>
          <source media="(max-width: 640px)" srcSet="images/sitio/portada-movil.webp" />
          <img src="images/sitio/portada.webp" alt="" fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover" />
        </picture>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/80 to-navy/20 lg:bg-linear-to-r lg:via-navy/75 lg:to-navy/10" />
        <div className={`${frame} pt-32 pb-10 lg:py-20`}>
          <h1 className="max-w-[15ch] text-[2.3rem] leading-[1.06] sm:text-5xl lg:text-[3.6rem]">Uniformes Textiles con la marca de tu empresa</h1>
          <p className="mt-4 max-w-[46ch] text-[1.05rem] leading-relaxed text-white/90 sm:text-lg">Confeccionamos ropa de trabajo, gorros publicitarios y accesorios para empresas de Lima y provincias.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#/productos" className={primaryButton}>Ver catálogo</a>
            <a href={whatsappHref()} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-white px-5 text-[0.95rem] font-semibold text-navy hover:bg-white/85"><WhatsAppIcon /> Solicitar cotización</a>
          </div>
        </div>
      </section>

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

      <section aria-labelledby="destacados" className={`${frame} py-14 lg:py-20`}>
        <div className="flex flex-wrap items-center justify-between gap-x-6">
          <h2 id="destacados" className={sectionTitle}>Los más versátiles</h2>
          <a href="#/productos" className={textLink}>Ver todo el catálogo</a>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
          {INVESTMENT_PRODUCTS.filter(({ reference }) => reference && featured.includes(reference)).map((product) => <ProductCard key={product.name} product={product} />)}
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
    </>
  );
}
