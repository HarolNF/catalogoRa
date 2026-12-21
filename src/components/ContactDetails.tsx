import { Clock, Factory, Mail, MapPin, Phone, Truck, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { COMPANY, phoneHref } from '../data/company';

export default function ContactDetails({ dark = false }: { dark?: boolean }) {
  const link = `inline-flex min-h-8 items-center hover:underline ${dark ? 'text-white' : 'text-ink'}`;
  const rows: { icon: LucideIcon; label: string; content: ReactNode }[] = [
    {
      icon: Phone,
      label: 'Teléfonos',
      content: COMPANY.phones.length > 0 && (
        <div className="grid justify-items-start">{COMPANY.phones.map((phone) => <a key={phone} href={phoneHref(phone)} className={link}>{phone}</a>)}</div>
      ),
    },
    { icon: Mail, label: 'Correo', content: COMPANY.email && <a href={`mailto:${COMPANY.email}`} className={`${link} break-all`}>{COMPANY.email}</a> },
    { icon: MapPin, label: 'Oficina', content: COMPANY.office },
    { icon: Factory, label: 'Fábrica', content: COMPANY.factory },
    { icon: Clock, label: 'Horario', content: COMPANY.hours },
    { icon: Truck, label: 'Cobertura', content: COMPANY.coverage },
  ];

  return (
    <dl className="grid gap-5">
      {rows.filter(({ content }) => content).map(({ icon: Icon, label, content }) => (
        <div key={label} className="grid grid-cols-[2.75rem_1fr] gap-x-3.5">
          <span aria-hidden="true" className={`row-span-2 grid size-11 place-items-center rounded-full ${dark ? 'bg-white/12 text-white' : 'bg-brand text-white'}`}><Icon size={20} /></span>
          <dt className={`text-sm ${dark ? 'text-white/75' : 'text-muted'}`}>{label}</dt>
          <dd className="font-medium">{content}</dd>
        </div>
      ))}
    </dl>
  );
}
