import { lineName, PRODUCT_LINES, productImage, type Product, type ProductLineId } from './makingHatCatalog';

export type CatalogFilter = ProductLineId | 'all' | 'servicios';

export const HAT_FILTERS = [
  '3 tapas', '4 tapas', '5 tapas', '6 tapas', 'Camionero', 'Militar', 'Tapa sol',
  'Deportivos', 'Rapero', 'Sombreros gilligan', 'Sombreros', 'Viseras',
] as const;

export type HatFilter = (typeof HAT_FILTERS)[number];
export type CatalogProduct = Product & { hatFilters: readonly HatFilter[] };

type CatalogRow = [
  reference: string | null, name: string, line: ProductLineId, description: string,
  existingImage?: string, hatFilters?: readonly HatFilter[],
];

const rows: CatalogRow[] = [
  ['GP6', 'Gorro Publicitario 6 Tapas', 'gorros-publicitarios', 'Tela drill tecnología, drill nuevo mundo, taslan o bull denim. Visera nacional/importada/deportiva. Regulador pega pega o hebilla metal/plástico. Bordado o estampado.', undefined, ['6 tapas']],
  ['GP3 / GP4 / GP5', 'Gorros Publicitarios de 3, 4 y 5 Tapas', 'gorros-publicitarios', 'Tres modelos para campañas y promociones: 3 tapas (económico), 4 tapas (bordado o estampado) y 5 tapas (visera y regulador a elección).', 'catalogo/gp3', ['3 tapas', '4 tapas', '5 tapas']],
  ['GPC', 'Gorro Camionero Publicitario', 'gorros-publicitarios', 'Modelo camionero con malla importada o nacional. Visera nacional/importada/deportiva. Regulador pega pega o plástico.', 'gorro-camionero', ['Camionero']],
  ['GPM', 'Gorro Militar Publicitario', 'gorros-publicitarios', 'Gorro modelo militar para campañas, empresas y publicidad. Personalizable con logo.', 'gorro-militar', ['Militar']],
  ['GPS', 'Gorro con Tapa Sol', 'gorros-publicitarios', 'Protección solar para trabajo en campo, activaciones y eventos al aire libre.', undefined, ['Tapa sol']],
  ['GPD', 'Gorro Deportivo / Gorros Rapero', 'gorros-publicitarios', 'Modelos deportivos y rapero para marcas, equipos y promociones.', undefined, ['Deportivos', 'Rapero']],
  ['SG', 'Sombrero Gilligan / Sombrero Publicitario', 'gorros-publicitarios', 'Sombreros publicitarios para marca y protección solar en eventos.', 'sombrero-gilligan', ['Sombreros gilligan', 'Sombreros']],
  ['VP', 'Visera Publicitaria', 'gorros-publicitarios', 'Visera liviana, ajustable y personalizable con bordado o estampado.', 'visera', ['Viseras']],
  ['CTI', 'Camisa Industrial de Trabajo', 'uniformes-industriales', 'Tela drill nuevo mundo u oxford. Opción con cinta reflectiva 3M y logo bordado.', 'camisa-casaca'],
  ['CHT', 'Chaleco Industrial / Alta Visibilidad', 'uniformes-industriales', 'Drill o malla 100% poliéster. Cintas reflectantes, cierre cremallera/velcro, bolsillos.', 'chaleco-industrial'],
  ['CAS', 'Casaca de Trabajo / Corporativa', 'uniformes-industriales', 'Casaca para uso industrial o corporativo, personalizable con logo.'],
  ['MAM', 'Mameluco Industrial', 'uniformes-industriales', 'Mameluco de trabajo resistente para operación y mantenimiento.'],
  ['PAN', 'Pantalón Industrial', 'uniformes-industriales', 'Pantalón de trabajo para uniformes industriales y corporativos.'],
  [null, 'Toca Elástica Blanca', 'uniformes-industriales', 'Toca ligera con ajuste elástico para mantener el cabello recogido durante el trabajo.', 'catalogo/toca-elastica-blanca'],
  [null, 'Toca con Elástico Premium', 'uniformes-industriales', 'Toca textil reutilizable con banda elástica.', 'catalogo/toca-elastica-premium'],
  [null, 'Tapacara Gris', 'uniformes-industriales', 'Cobertura textil para la cabeza y el cuello.', 'catalogo/tapacara-gris'],
  [null, 'Polo de Manga Larga', 'uniformes-industriales', 'Polo de cuello redondo y manga larga para uniformes de trabajo.', 'catalogo/polo-manga-larga'],
  [null, 'Camisa Agroindustrial', 'uniformes-agroindustriales', 'Camisa de trabajo para equipos de campo y operaciones agroindustriales.', 'catalogo/camisa-agroindustrial'],
  [null, 'Pantalón Agroindustrial', 'uniformes-agroindustriales', 'Pantalón de trabajo para equipos de campo y operaciones agroindustriales.', 'catalogo/pantalon-agroindustrial'],
  [null, 'Sombrero con Cubrenuca', 'uniformes-agroindustriales', 'Sombrero de ala ancha con cobertura para la nuca, pensado para labores al aire libre.', 'catalogo/sombrero-cubrenuca'],
  [null, 'Pantalón Multibolsillos', 'uniformes-agroindustriales', 'Pantalón de trabajo con bolsillos laterales para labores de campo.', 'catalogo/pantalon-multibolsillos'],
  ['MOC', 'Mochila / Maletín Publicitario', 'accesorios', 'Mochilas y maletines corporativos personalizados con logo.'],
  ['ACC', 'Bolsa / Mandil / Toalla', 'accesorios', 'Bolsas, mandiles y toallas personalizadas para campañas y uso corporativo.'],
];

const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export const CATALOG_PRODUCTS: CatalogProduct[] = PRODUCT_LINES.flatMap(({ id }) =>
  rows.filter((row) => row[2] === id).map(([reference, name, lineId, shortDesc, existingImage, hatFilters = []]) => ({
    id: `catalogo-${normalize(reference ?? name).replace(/[^a-z0-9]+/g, '-')}`,
    name, lineId, shortDesc, reference: reference ?? undefined, hatFilters,
    image: productImage(existingImage ?? `catalogo/${reference?.toLowerCase()}`),
  })),
);

export const PERSONALIZATION_SERVICES = [
  { name: 'Bordado', description: 'Bordado computarizado e industrial para prendas armadas o por armar.' },
  { name: 'Estampado', description: 'Aplicación de logos y diseños para gorros, uniformes y accesorios textiles.' },
  { name: 'Sublimado', description: 'Sublimado textil para personalización de prendas y piezas.' },
];

export function filterCatalog(line: CatalogFilter, search: string, hat: HatFilter | null) {
  const terms = normalize(search.trim()).split(/\s+/).filter(Boolean);
  return CATALOG_PRODUCTS.filter((product) => {
    if (line !== 'all' && line !== product.lineId) return false;
    if (line === 'gorros-publicitarios' && hat && !product.hatFilters.includes(hat)) return false;
    const text = normalize(`${product.name} ${product.shortDesc} ${lineName(product.lineId)} ${product.hatFilters.join(' ')}`);
    const references = product.reference?.toLowerCase().split(/\s*\/\s*/) ?? [];
    return terms.every((term) => references.includes(term) || text.includes(term));
  });
}
