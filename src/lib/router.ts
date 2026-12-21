import { useEffect, useState } from 'react';

const readPath = () => window.location.hash.replace(/^#\/?/, '');

/**
 * Rutas con hash: funcionan en cualquier hosting estático y con el botón Atrás.
 * Un enlace nuevo abre la página arriba; Atrás devuelve al punto donde estaba la persona.
 */
export function useRoute() {
  const [path, setPath] = useState(readPath);

  useEffect(() => {
    const positions = new Map<string, number>();
    let fromLink = false;
    window.history.scrollRestoration = 'manual';

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href^="#/"]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
      positions.set(readPath(), window.scrollY);
      fromLink = link.getAttribute('href') !== window.location.hash;
      if (!fromLink) window.scrollTo({ top: 0 });
    };
    const onHashChange = () => {
      const next = readPath();
      const top = fromLink ? 0 : (positions.get(next) ?? 0);
      fromLink = false;
      setPath(next);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        window.scrollTo({ top, behavior: 'instant' });
        document.querySelector<HTMLElement>('#contenido')?.focus({ preventScroll: true });
      }));
    };

    document.addEventListener('click', onClick, true);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const [page = '', detail = ''] = path.split('/');
  return { path, page, detail };
}
