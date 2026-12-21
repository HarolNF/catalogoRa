export const BRAND_NAME = 'Investment Capital';

/** Datos de contacto. Un campo vacío no se muestra; una red social vacía muestra su icono sin enlace. */
export const COMPANY = {
  whatsapp: '51980216266',
  /** El primero es el principal: aparece en el encabezado y el menú móvil. */
  phones: ['+51 980 216 266', '+51 943 946 143', '+51 910 482 595'],
  email: 'ventas@mhperu.com',
  office: '',
  factory: '',
  hours: '',
  coverage: 'Atención en Lima y provincias',
  social: { facebook: '', tiktok: '', instagram: '' },
};

export const phoneHref = (phone: string) => `tel:${phone.replace(/\s/g, '')}`;

export const whatsappHref = (message = `Hola, ${BRAND_NAME}. Quisiera solicitar una cotización.`) =>
  `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
