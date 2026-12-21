import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { BRAND_NAME, whatsappHref } from '../data/company';
import { INVESTMENT_PRODUCTS, catalogLineName, getProductSpecifications, type InvestmentProduct } from '../data/investmentCatalog';
import { Photo, ProductCard, WhatsAppIcon, frame, sectionTitle, whatsappButton } from './ui';

export default function ProductPage({ product }: { product: InvestmentProduct }) {
  const [quantity, setQuantity] = useState('');
  const details = getProductSpecifications(product);
  const related = INVESTMENT_PRODUCTS.filter((item) => item.line === product.line && item !== product).slice(0, 4);
  const reference = product.reference ? ` (Ref. ${product.reference})` : '';
  const message = `Hola, ${BRAND_NAME}. Quisiera cotizar: ${product.name}${reference}.${quantity ? `\nCantidad: ${quantity} unidades.` : ''}`;

  return (
    <div className={`${frame} pt-3 pb-14 lg:pt-6 lg:pb-20`}>
      <a href={`#/productos/${product.line}`} className="-ml-1 inline-flex min-h-11 items-center gap-1 text-[0.95rem] font-medium text-muted hover:text-brand"><ChevronLeft size={18} aria-hidden="true" /> {catalogLineName(product.line)}</a>
      <div className="mt-2 grid items-start gap-7 md:grid-cols-2 lg:gap-16">
        <div className="aspect-square rounded-md bg-mist p-6 sm:p-10"><Photo src={product.image} alt={product.name} eager className="size-full object-contain mix-blend-multiply" /></div>
        <div>
          <h1 className="text-[1.85rem] sm:text-4xl">{product.name}</h1>
          {product.reference && <p className="mt-2 text-muted">Ref. {product.reference}</p>}
          <p className="mt-4 text-[1.05rem] leading-relaxed">{product.description}</p>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {details.map(({ label, value }) => (
              <div key={label} className="grid gap-0.5 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                <dt className="text-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {details.some(({ isDemo }) => isDemo) && <p className="mt-3 text-sm text-muted">Materiales y medidas referenciales. Se confirman en la cotización.</p>}
          <div className="mt-6 grid gap-3 sm:grid-cols-[8.5rem_1fr] sm:items-end">
            <label className="block text-sm font-medium">Cantidad
              <input type="number" inputMode="numeric" min={1} value={quantity} placeholder="Ej.: 50" onChange={(event) => setQuantity(event.target.value.replace(/\D/g, ''))} className="mt-1.5 block min-h-12 w-full rounded-md border border-[#8492a6] px-3.5 text-base placeholder:text-muted" />
            </label>
            <a href={whatsappHref(message)} target="_blank" rel="noreferrer" className={whatsappButton}><WhatsAppIcon /> Cotizar por WhatsApp</a>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="mt-16 border-t border-line pt-10">
          <h2 id="relacionados" className={sectionTitle}>De la misma línea</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">{related.map((item) => <ProductCard key={item.name} product={item} showLine={false} />)}</div>
        </section>
      )}
    </div>
  );
}
