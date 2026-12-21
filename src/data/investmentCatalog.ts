import { CATALOG_PRODUCTS } from './productCatalog';

export const CATALOG_CATEGORIES = [
  { id: 'all', name: 'Todos' },
  { id: 'uniformes-industriales', name: 'Uniformes industriales' },
  { id: 'uniformes-agroindustriales', name: 'Uniformes agroindustriales' },
  { id: 'gorros-publicitarios', name: 'Gorros publicitarios' },
  { id: 'accesorios', name: 'Accesorios' },
  { id: 'proteccion', name: 'Protección personal' },
  { id: 'servicios', name: 'Personalización' },
] as const;

export type CatalogFilter = (typeof CATALOG_CATEGORIES)[number]['id'];
type CatalogLine = Exclude<CatalogFilter, 'all' | 'proteccion' | 'servicios'>;

export const HAT_TYPES = [
  '3 tapas', '4 tapas', '5 tapas', '6 tapas', 'Camionero', 'Militar',
  'Tapa sol', 'Deportivos', 'Rapero', 'Sombrero Gilligan', 'Sombreros', 'Viseras',
] as const;
export type HatType = (typeof HAT_TYPES)[number];

export const catalogLineName = (line: CatalogLine) => CATALOG_CATEGORIES.find((item) => item.id === line)?.name ?? '';

export type InvestmentProduct = {
  reference?: string;
  name: string;
  line: CatalogLine;
  description: string;
  image: string;
  hatType?: HatType;
};

const LINE_COVERS: Partial<Record<CatalogFilter, string>> = {
  'uniformes-industriales': 'images/investment-capital/catalogo/ropa/cht.png',
  'uniformes-agroindustriales': 'images/investment-capital/catalogo/ropa/camisa-agroindustrial.png',
  'gorros-publicitarios': 'images/investment-capital/catalogo/ropa/gpc.png',
  accesorios: 'images/investment-capital/catalogo/mal.webp',
  proteccion: 'images/sitio/epp.webp',
};

/** Líneas que se muestran en el menú, la portada y el pie de página. */
export const PRODUCT_LINKS = CATALOG_CATEGORIES.flatMap(({ id, name }) => {
  const cover = LINE_COVERS[id];
  return cover ? [{ id, name, cover }] : [];
});

export const SAFETY_ITEMS = [
  'Casco de seguridad', 'Barbiquejo', 'Lentes de seguridad', 'Visor',
  'Tapón de oído', 'Respirador', 'Arnés de seguridad', 'Botas de seguridad',
];

const whitePhoto = (name: string) => `images/investment-capital/catalogo/ropa/${name}.png`;
const photo = (name: string) => `images/investment-capital/catalogo/${name}.webp`;

type ProductRow = [string, string, string, string, HatType?];

function products(line: CatalogLine, rows: ProductRow[]): InvestmentProduct[] {
  return rows.map(([reference, name, description, image, hatType]) => ({ reference: reference || undefined, name, line, description, image, hatType }));
}

export const INVESTMENT_PRODUCTS: InvestmentProduct[] = [
  ...products('gorros-publicitarios', [
    ['GP6', 'Gorro Publicitario 6 Tapas', 'Drill tecnología, drill nuevo mundo, taslan o bull denim. Visera y regulador a elección.', whitePhoto('gp6'), '6 tapas'],
    ['GP5', 'Gorro Publicitario 5 Tapas', 'Modelo 5 tapas personalizable. Opciones de visera y regulador.', whitePhoto('gp5'), '5 tapas'],
    ['GP4', 'Gorro Publicitario 4 Tapas', 'Modelo 4 tapas para campañas y marca. Bordado o estampado.', whitePhoto('gp4'), '4 tapas'],
    ['GP3', 'Gorro Publicitario 3 Tapas / Económico', 'Opción económica para promociones y eventos.', whitePhoto('gp3'), '3 tapas'],
    ['GPC', 'Gorro Camionero Publicitario', 'Malla importada o nacional. Visera y regulador a elección.', whitePhoto('gpc'), 'Camionero'],
    ['GPM', 'Gorro Militar Publicitario', 'Modelo militar para campañas y publicidad.', whitePhoto('gpm'), 'Militar'],
    ['GPS', 'Gorro con Tapa Sol', 'Protección para actividades al aire libre y campo.', whitePhoto('gps'), 'Tapa sol'],
    ['GPD', 'Gorro Deportivo', 'Modelo deportivo para equipos y promociones.', whitePhoto('gpd'), 'Deportivos'],
    ['GPR', 'Gorro Rapero', 'Estilo rapero personalizable para marca.', whitePhoto('gpr'), 'Rapero'],
    ['SG', 'Sombrero Gilligan Publicitario', 'Sombrero para sol y branding en eventos.', whitePhoto('sg'), 'Sombrero Gilligan'],
    ['SP', 'Sombrero Publicitario', 'Sombrero publicitario personalizado.', whitePhoto('sp'), 'Sombreros'],
    ['VP', 'Visera Publicitaria', 'Liviana y ajustable, personalizable con logo.', whitePhoto('vp'), 'Viseras'],
  ]),
  ...products('uniformes-industriales', [
    ['CTI', 'Camisa Industrial de Trabajo', 'Tela drill u oxford. Opción cinta reflectiva y logo bordado.', whitePhoto('cti')],
    ['CHT', 'Chaleco Industrial / Alta Visibilidad', 'Drill o malla 100% poliéster. Cintas reflectantes y bolsillos.', whitePhoto('cht')],
    ['CAS', 'Casaca de Trabajo / Corporativa', 'Uso industrial o corporativo, personalizable.', whitePhoto('cas')],
    ['MAM', 'Mameluco Industrial', 'Resistente para operación y mantenimiento.', whitePhoto('mam')],
    ['PAN', 'Pantalón Industrial', 'Pantalón de trabajo para uniformes industriales.', whitePhoto('pan')],
  ]),
  ...CATALOG_PRODUCTS.filter(({ lineId }) => lineId === 'uniformes-agroindustriales').map(
    ({ id, reference, name, lineId, shortDesc }) => ({
      reference, name, line: lineId, description: shortDesc, image: whitePhoto(id.replace(/^catalogo-/, '')),
    }),
  ),
  ...products('accesorios', [
    ['MOC', 'Mochila Publicitaria', 'Mochila personalizada para uso corporativo.', photo('moc')],
    ['MAL', 'Maletín Publicitario', 'Maletín corporativo personalizado.', photo('mal')],
    ['BOL', 'Bolsa Publicitaria', 'Bolsa reusable para campañas y eventos.', photo('bol')],
    ['MAN', 'Mandil Publicitario', 'Mandil para gastronomía, activaciones o trabajo.', whitePhoto('man')],
    ['TOA', 'Toalla Personalizada', 'Toalla con logo para kits corporativos.', photo('toa')],
  ]),
];

const SPEC_FIELDS = [
  ['material', 'Tela o material'],
  ['size', 'Tallas o medidas'],
  ['fit', 'Ajuste'],
  ['construction', 'Detalles del modelo'],
  ['personalization', 'Personalización'],
  ['use', 'Uso recomendado'],
] as const;

type ProductSpecifications = Partial<Record<(typeof SPEC_FIELDS)[number][0], string>>;

const specifications: Readonly<Record<string, ProductSpecifications | undefined>> = {
  GP6: {
    material: 'Drill tecnología, drill Nuevo Mundo, taslan o bull denim.',
    fit: 'Regulador de velcro o hebilla de metal o plástico.',
    construction: 'Construcción de 6 tapas. Visera nacional, importada o deportiva, a elección.',
    personalization: 'Bordado o estampado.',
  },
  GP5: { construction: 'Construcción de 5 tapas. Visera y regulador a elección.' },
  GP4: { construction: 'Construcción de 4 tapas.', personalization: 'Bordado o estampado.', use: 'Campañas y promoción de marca.' },
  GP3: { construction: 'Construcción de 3 tapas. Modelo económico.', use: 'Promociones y eventos.' },
  GPC: {
    material: 'Malla nacional o importada.',
    fit: 'Regulador de velcro o plástico.',
    construction: 'Visera nacional, importada o deportiva, a elección.',
  },
  GPM: { construction: 'Corte estilo militar.', personalization: 'Permite incorporar un logotipo.' },
  GPS: { construction: 'Incluye tapa sol.', use: 'Trabajo de campo, activaciones y eventos al aire libre.' },
  GPD: { use: 'Equipos deportivos y promociones.' },
  GPR: { construction: 'Corte estilo rapero.', personalization: 'Personalizable para la marca.' },
  SG: { use: 'Actividades al sol, eventos y promoción de marca.' },
  SP: { personalization: 'Personalizable para campañas y eventos.' },
  VP: { fit: 'Ajustable.', construction: 'Visera ligera.', personalization: 'Logotipo bordado o estampado.' },
  CTI: {
    material: 'Drill Nuevo Mundo u oxford.',
    construction: 'Cinta reflectiva opcional.',
    personalization: 'Opción de logotipo bordado.',
  },
  CHT: {
    material: 'Drill o malla de poliéster al 100 %.',
    construction: 'Cintas reflectantes y bolsillos. Cierre de cremallera o velcro.',
  },
  CAS: { personalization: 'Permite incorporar un logotipo.', use: 'Uniformes de trabajo o de uso corporativo.' },
  MAM: { use: 'Labores de operación y mantenimiento.' },
  PAN: { use: 'Uniformes industriales y corporativos.' },
  'Camisa Agroindustrial': { use: 'Equipos de campo y operaciones agroindustriales.' },
  'Pantalón Agroindustrial': { use: 'Equipos de campo y operaciones agroindustriales.' },
  'Sombrero con Cubrenuca': { construction: 'Ala ancha y cobertura para la nuca.', use: 'Labores al aire libre.' },
  'Pantalón Multibolsillos': { construction: 'Bolsillos laterales.', use: 'Labores de campo.' },
  MOC: { personalization: 'Permite incorporar un logotipo.', use: 'Uso corporativo.' },
  MAL: { personalization: 'Permite incorporar un logotipo.', use: 'Uso corporativo.' },
  BOL: { construction: 'Bolsa reutilizable.', use: 'Campañas y eventos.' },
  MAN: { use: 'Gastronomía, activaciones o trabajo.' },
  TOA: { personalization: 'Permite incorporar un logotipo.', use: 'Kits corporativos.' },
};

// Demo values are fallbacks only; confirmed specifications always take precedence.
const adultSizes = 'S, M, L, XL y 2XL.';
const waistSizes = '28, 30, 32, 34, 36, 38, 40 y 42 (cintura en pulgadas).';
const adjustableFit = 'Contorno de cabeza: 54 a 60 cm.';
const demoSpecifications: Readonly<Record<string, ProductSpecifications | undefined>> = {
  GP6: { size: adjustableFit },
  GP5: { material: 'Drill de algodón.', size: adjustableFit },
  GP4: { material: 'Mezcla de algodón y poliéster.', size: 'Contorno de cabeza: 54 a 59 cm.' },
  GP3: { material: 'Poliéster.', size: 'Contorno de cabeza: 53 a 59 cm.' },
  GPC: { size: adjustableFit },
  GPM: { material: 'Drill de algodón.', size: 'Contorno de cabeza: M (56–57 cm) y L (58–59 cm).' },
  GPS: { material: 'Taslan.', size: adjustableFit },
  GPD: { material: 'Poliéster ligero.', size: 'Contorno de cabeza: 53 a 60 cm.' },
  GPR: { material: 'Sarga de algodón.', size: 'Contorno de cabeza: 55 a 61 cm.' },
  SG: { material: 'Drill de algodón.', size: 'Contorno de cabeza: S/M (54–57 cm) y L/XL (58–61 cm).' },
  SP: { material: 'Fibra trenzada.', size: 'Contorno de cabeza: M (56–57 cm) y L (58–59 cm).' },
  VP: { material: 'Poliéster.', size: adjustableFit },
  CTI: { size: adultSizes },
  CHT: { size: 'M, L, XL y 2XL.' },
  CAS: { material: 'Sarga de algodón y poliéster.', size: adultSizes },
  MAM: { material: 'Drill de algodón.', size: 'M, L, XL y 2XL.' },
  PAN: { material: 'Drill de algodón.', size: waistSizes },
  'Camisa Agroindustrial': { material: 'Drill ligero de algodón.', size: adultSizes },
  'Pantalón Agroindustrial': { material: 'Mezcla de algodón y poliéster.', size: waistSizes },
  'Sombrero con Cubrenuca': { material: 'Poliéster ligero.', size: 'Contorno de cabeza: 55 a 61 cm.' },
  'Pantalón Multibolsillos': { material: 'Drill de algodón.', size: waistSizes },
  MOC: { material: 'Poliéster.', size: '42 × 30 × 14 cm (alto × ancho × fondo).' },
  MAL: { material: 'Poliéster.', size: '30 × 40 × 8 cm (alto × ancho × fondo).' },
  BOL: { material: 'Lona de algodón.', size: '38 × 35 cm (alto × ancho), sin asas.' },
  MAN: { material: 'Mezcla de algodón y poliéster.', size: '75 × 65 cm (alto × ancho), sin tiras.' },
  TOA: { material: 'Algodón de rizo.', size: '30 × 50 cm o 70 × 140 cm.' },
};

export function getProductSpecifications(product: InvestmentProduct) {
  const key = product.reference ?? product.name;
  const details = specifications[key];
  const demo = demoSpecifications[key];
  return SPEC_FIELDS.flatMap(([field, label]) => {
    const confirmed = details?.[field];
    const example = demo?.[field];
    if (confirmed) return [{ label, value: confirmed, isDemo: false }];
    return example ? [{ label, value: example, isDemo: true }] : [];
  });
}

export const PERSONALIZATION = [
  { name: 'Bordado', description: 'Bordado computarizado e industrial para prendas armadas o por armar.' },
  { name: 'Estampado', description: 'Aplicación de logos y diseños para gorros, uniformes y accesorios.' },
  { name: 'Sublimado', description: 'Sublimado textil para personalización de prendas y piezas.' },
];

const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function filterInvestmentCatalog(line: CatalogFilter, search: string) {
  const terms = normalize(search.trim()).split(/\s+/).filter(Boolean);
  return INVESTMENT_PRODUCTS.filter((product) => {
    if (line !== 'all' && line !== product.line) return false;
    const details = getProductSpecifications(product).map(({ value }) => value).join(' ');
    const text = normalize(`${product.name} ${product.description} ${catalogLineName(product.line)} ${product.hatType ?? ''} ${details}`);
    return terms.every((term) => product.reference?.toLowerCase() === term || text.includes(term));
  });
}

export const productSlug = (product: InvestmentProduct) =>
  normalize(product.reference ?? product.name).replace(/[^a-z0-9]+/g, '-');

export const findProduct = (slug: string) => INVESTMENT_PRODUCTS.find((product) => productSlug(product) === slug);
