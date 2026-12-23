import { Flag, ScanEye, UsersRound } from 'lucide-react';
import { CLIENTS } from '../data/clients';
import { Photo, frame, primaryButton, sectionTitle } from './ui';

const principles = [
  { name: 'Misión', Icon: Flag, description: 'Confeccionar prendas funcionales que respondan al trabajo diario y representen a cada marca.' },
  { name: 'Visión', Icon: ScanEye, description: 'Ser una opción de confianza en confección textil para empresas del Perú.' },
  { name: 'Valores', Icon: UsersRound, description: 'Escucha, responsabilidad y cuidado por los detalles, desde el pedido hasta el acabado.' },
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

export default function CompanyProfile() {
  return (
    <>
      <section className={`${frame} grid items-center gap-8 py-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:py-20`}>
        <div>
          <h1 className="text-[2.1rem] sm:text-5xl">Confección textil para empresas</h1>
          <p className="mt-4 max-w-[48ch] text-[1.05rem] leading-relaxed text-muted sm:text-lg">Confeccionamos y personalizamos uniformes, gorros y accesorios para equipos de trabajo, empresas y campañas en todo el Perú.</p>
          <a href="#/productos" className={`${primaryButton} mt-6 w-full sm:w-auto`}>Ver catálogo</a>
        </div>
        <Photo src="images/sitio/taller.webp" alt="Sala con máquinas de coser industriales" eager className="aspect-[3/2] w-full rounded-md object-cover" />
      </section>

      <section aria-label="Misión, visión y valores" className={`${frame} pb-6 lg:pb-8`}>
        <div className="grid gap-5 md:grid-cols-3">
          {principles.map(({ name, Icon, description }) => (
            <div key={name} className="rounded-2xl bg-white p-6 shadow-[0_4px_32px_rgb(18_34_74/0.12)] md:pb-12 lg:p-8 lg:pb-16">
              <div className="flex items-center gap-3">
                <Icon size={36} strokeWidth={1.75} className="shrink-0 text-brand" aria-hidden="true" />
                <h2 className="text-2xl">{name}</h2>
              </div>
              <p className="mt-4 leading-relaxed">{description}</p>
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
          {CLIENTS.map(({ name, image, size }) => (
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
