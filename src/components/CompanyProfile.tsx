import { Photo, frame, primaryButton, sectionTitle } from './ui';

const principles = [
  { name: 'Misión', description: 'Confeccionar prendas funcionales que respondan al trabajo diario y representen a cada marca.' },
  { name: 'Visión', description: 'Ser una opción de confianza en confección textil para empresas del Perú.' },
  { name: 'Valores', description: 'Escucha, responsabilidad y cuidado por los detalles, desde el pedido hasta el acabado.' },
];

const process = [
  { name: 'Corte', image: 'corte', description: 'Definimos contigo el modelo, la tela y las cantidades, y cortamos según el patrón.' },
  { name: 'Confección', image: 'costura', description: 'Armamos las prendas y revisamos las costuras.' },
  { name: 'Bordado', image: 'bordado', description: 'Bordado computarizado para prendas armadas o por armar.' },
  { name: 'Estampado', image: 'estampado', description: 'Aplicamos logos y diseños, y revisamos el acabado final.' },
];

const team = [
  { name: 'Asesoría comercial', description: 'Te orienta en la elección del modelo, la tela y la personalización.' },
  { name: 'Producción textil', description: 'Se encarga del corte, el armado y la confección.' },
  { name: 'Personalización y acabados', description: 'Aplica el diseño y revisa la presentación final de las prendas.' },
];

const clientBrands = [
  { name: 'Agrofutura', image: 'agrofutura', size: 'w-52' },
  { name: 'Grupo Rocío', image: 'grupo-rocio', size: 'h-24' },
  { name: 'Agrícola Cerro Prieto', image: 'cerro-prieto', size: 'w-48' },
];

export default function CompanyProfile() {
  return (
    <>
      <section className={`${frame} grid items-center gap-8 py-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:py-20`}>
        <div>
          <h1 className="text-[2.1rem] sm:text-5xl">Confección textil para empresas</h1>
          <p className="mt-4 max-w-[48ch] text-[1.05rem] leading-relaxed text-muted sm:text-lg">Confeccionamos y personalizamos uniformes, gorros y accesorios para equipos de trabajo, empresas y campañas en todo el Perú.</p>
          <a href="#/productos" className={`${primaryButton} mt-6 w-full sm:w-auto`}>Ver catálogo</a>
        </div>
        <Photo src="images/sitio/taller.webp" alt="Mesas de trabajo con telas en un taller de confección" eager className="aspect-[3/2] w-full rounded-md object-cover" />
      </section>

      <section aria-label="Misión, visión y valores" className="on-dark bg-navy text-white">
        <div className={`${frame} grid gap-8 py-12 md:grid-cols-3 md:gap-12 lg:py-16`}>
          {principles.map(({ name, description }) => (
            <div key={name}>
              <h2 className="text-2xl">{name}</h2>
              <p className="mt-2 leading-relaxed text-white/85">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="procesos" className={`${frame} py-14 lg:py-20`}>
        <h2 id="procesos" className={sectionTitle}>Nuestros procesos</h2>
        <ol className="mt-6 grid gap-x-5 gap-y-8 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map(({ name, image, description }) => (
            <li key={name}>
              <Photo src={`images/sitio/${image}.webp`} alt="" className="aspect-[4/3] w-full rounded-md object-cover" />
              <h3 className="mt-4 text-lg font-semibold">{name}</h3>
              <p className="mt-1 leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="equipo" className="bg-mist">
        <div className={`${frame} grid gap-6 py-14 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-20`}>
          <h2 id="equipo" className={sectionTitle}>Quién atiende tu pedido</h2>
          <dl className="divide-y divide-line border-y border-line">
            {team.map(({ name, description }) => (
              <div key={name} className="grid gap-1 py-5 sm:grid-cols-[1fr_1.4fr] sm:gap-6">
                <dt className="text-lg font-semibold">{name}</dt>
                <dd className="leading-relaxed text-muted">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="clientes" className={`${frame} py-14 lg:py-20`}>
        <h2 id="clientes" className={sectionTitle}>Nuestros clientes</h2>
        <ul className="mt-6 grid gap-6 sm:mt-8 sm:grid-cols-3 sm:gap-5">
          {clientBrands.map(({ name, image, size }) => (
            <li key={name}>
              <div className="grid h-36 place-items-center rounded-md border border-line p-4 sm:h-44"><Photo src={`images/clientes/${image}.webp`} alt="" className={`${size} max-h-full max-w-full object-contain`} /></div>
              <p className="mt-3 text-center text-lg font-semibold">{name}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
