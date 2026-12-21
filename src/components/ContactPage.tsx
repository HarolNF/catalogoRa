import type { FormEvent } from 'react';
import { BRAND_NAME, whatsappHref } from '../data/company';
import ContactDetails from './ContactDetails';
import { WhatsAppIcon, frame, whatsappButton } from './ui';

const fields = [
  { name: 'name', label: 'Nombre y apellido', autoComplete: 'name', required: true },
  { name: 'company', label: 'Empresa (opcional)', autoComplete: 'organization', required: false },
] as const;
const input = 'mt-1.5 block min-h-12 w-full rounded-md border border-[#8492a6] bg-white px-3.5 py-2.5 text-base';

export default function ContactPage() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    const message = [
      `Hola, ${BRAND_NAME}.`,
      `Soy ${value('name')}${value('company') ? `, de ${value('company')}` : ''}.`,
      '',
      value('message'),
    ].join('\n');
    window.open(whatsappHref(message), '_blank', 'noopener');
  }

  return (
    <section className={`${frame} grid gap-10 py-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-20`}>
      <div>
        <h1 className="text-[2.1rem] sm:text-5xl">Contacto</h1>
        <p className="mt-4 mb-8 max-w-[44ch] text-[1.05rem] leading-relaxed text-muted">Cuéntanos qué prendas necesitas, la cantidad aproximada y si llevarán logo. Con eso preparamos tu cotización.</p>
        <ContactDetails />
      </div>
      <form onSubmit={handleSubmit} className="h-fit rounded-md bg-mist p-5 sm:p-8">
        <h2 className="text-2xl">Escríbenos</h2>
        <div className="mt-5 grid gap-5">
          {fields.map(({ name, label, autoComplete, required }) => (
            <label key={name} className="block font-medium">{label}<input name={name} autoComplete={autoComplete} required={required} className={input} /></label>
          ))}
          <label className="block font-medium">¿Qué necesitas?<textarea name="message" rows={5} required placeholder="Ej.: 50 camisas de drill con logo bordado" className={`${input} resize-y placeholder:text-muted`} /></label>
        </div>
        <button type="submit" className={`${whatsappButton} mt-6 w-full`}><WhatsAppIcon /> Continuar en WhatsApp</button>
        <p className="mt-3 text-sm text-muted">Se abrirá WhatsApp con tu mensaje listo para enviar.</p>
      </form>
    </section>
  );
}
