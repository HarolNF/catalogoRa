# Catálogo Investment Capital

Sitio de catálogo en React 19 + Vite + Tailwind CSS v4, en español.

## Comandos

- `npm install`: instala dependencias
- `npm run dev`: servidor local en http://localhost:5173
- `npm run build`: genera `dist/`

## Estructura

- `src/App.tsx`: decide qué página mostrar según la ruta
- `src/lib/router.ts`: rutas con hash (`#/productos/...`, `#/producto/...`), scroll y foco
- `src/data/company.ts`: teléfonos, correo, dirección, horario y redes. Un dato vacío no se muestra; una red social sin enlace muestra solo su icono
- `src/data/investmentCatalog.ts`: productos, líneas y fichas técnicas
- `src/components/`: páginas y piezas de interfaz
- `src/index.css`: colores y tipografía de la marca (`@theme`)
- `public/images/sitio/`: logo, fotos de portada, procesos y sectores

## Estilo

- Usa clases de Tailwind en el JSX. Los estilos globales de elementos van dentro de `@layer base`; fuera de una capa anulan las utilidades.
- Exporta los componentes de página como `default`.
- Diseña primero para móvil: áreas táctiles de 44 px como mínimo y sin desplazamiento horizontal.
