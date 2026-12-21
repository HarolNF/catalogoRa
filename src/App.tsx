import { useEffect, useState } from 'react';
import CatalogPage from './components/CatalogPage';
import CompanyProfile from './components/CompanyProfile';
import ContactPage from './components/ContactPage';
import Footer from './components/Footer';
import Home from './components/Home';
import Navbar from './components/Navbar';
import ProductPage from './components/ProductPage';
import { WhatsAppIcon } from './components/ui';
import { BRAND_NAME, whatsappHref } from './data/company';
import { CATALOG_CATEGORIES, findProduct } from './data/investmentCatalog';
import { useRoute } from './lib/router';

export default function App() {
  const { path, page, detail } = useRoute();
  const [query, setQuery] = useState('');
  const product = page === 'producto' ? findProduct(detail) : undefined;
  const inCatalog = page === 'productos' || (page === 'producto' && !product);
  const category = CATALOG_CATEGORIES.find(({ id }) => id === detail) ?? CATALOG_CATEGORIES[0];

  const title = product?.name
    ?? (inCatalog ? (category.id === 'all' ? 'Catálogo' : category.name) : page === 'nosotros' ? 'Nosotros' : page === 'contacto' ? 'Contacto' : '');
  useEffect(() => {
    document.title = title ? `${title} | ${BRAND_NAME}` : `${BRAND_NAME} | Uniformes, gorros y accesorios`;
  }, [title]);

  let content = <Home />;
  if (product) content = <ProductPage key={detail} product={product} />;
  else if (inCatalog) content = <CatalogPage line={category.id} query={query} onQuery={setQuery} />;
  else if (page === 'nosotros') content = <CompanyProfile />;
  else if (page === 'contacto') content = <ContactPage />;

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar path={path} page={page} />
      <main id="contenido" tabIndex={-1} className="flex-1">{content}</main>
      <Footer />
      {/* Estas páginas ya tienen su propio botón de WhatsApp. */}
      {page !== 'contacto' && !product && <a href={whatsappHref()} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp" className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg ring-2 ring-white hover:bg-[#0f6338] sm:right-6 sm:bottom-6">
        <WhatsAppIcon className="size-7" />
      </a>}
    </div>
  );
}
