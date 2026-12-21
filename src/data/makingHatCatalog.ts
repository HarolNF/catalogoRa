export const PRODUCT_LINES = [
  { id: 'uniformes-industriales', name: 'Uniformes Industriales', cover: 'chaleco-industrial' },
  { id: 'uniformes-agroindustriales', name: 'Uniformes Agroindustriales', cover: 'catalogo/camisa-agroindustrial' },
  { id: 'gorros-publicitarios', name: 'Gorros Publicitarios', cover: 'catalogo/gp6' },
  { id: 'accesorios', name: 'Accesorios', cover: 'mochila' },
] as const;

export type ProductLineId = (typeof PRODUCT_LINES)[number]['id'];
export type Product = {
  id: string;
  name: string;
  lineId: ProductLineId;
  shortDesc: string;
  image: string;
  reference?: string;
};

export const productImage = (id: string) => `images/making-hat/${id}.webp`;
export const lineName = (id: ProductLineId) => PRODUCT_LINES.find((line) => line.id === id)?.name ?? '';

const productRows: [string, string, ProductLineId, string][] = [
  ['gorro-6-tapas', 'Gorro Publicitario 6 Tapas', 'gorros-publicitarios', 'Drill / Bordado o estampado'],
  ['gorro-camionero', 'Gorro Camionero con Malla', 'gorros-publicitarios', 'Frente rígido / Malla transpirable'],
  ['gorro-militar', 'Gorro Modelo Militar', 'gorros-publicitarios', 'Tela resistente / Personalizable'],
  ['sombrero-gilligan', 'Sombrero Gilligan Publicitario', 'gorros-publicitarios', 'Protección solar / Bordado'],
  ['visera', 'Visera Publicitaria', 'gorros-publicitarios', 'Ajustable / Logo bordado'],
  ['chaleco-industrial', 'Chaleco Industrial Alta Visibilidad', 'uniformes-industriales', 'Drill / Cintas reflectivas'],
  ['camisa-casaca', 'Camisa / Casaca de Trabajo', 'uniformes-industriales', 'Confección corporativa'],
  ['mochila', 'Mochila Publicitaria', 'accesorios', 'Tela resistente / Logo'],
  ['bolsa-tocuyo', 'Bolsa Ecológica Tocuyo', 'accesorios', 'Tocuyo / Estampado'],
  ['mandil', 'Mandil Corporativo', 'accesorios', 'Uso gastronómico o activación'],
];

export const PRODUCTS: Product[] = productRows.map(([id, name, lineId, shortDesc]) => ({
  id, name, lineId, shortDesc, image: productImage(id),
}));
