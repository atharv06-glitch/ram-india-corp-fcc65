import { useLocation } from 'react-router-dom';

/**
 * Tells the menus which link belongs to the page being viewed.
 * `page` is an exact match; `section` also covers pages underneath (/projects/swastika).
 * Links to a part of a page (#...) are never marked.
 */
export function useActivePage() {
  const path = useLocation().pathname.replace(/(.)\/$/, '$1');

  return {
    page: (href) => href === path,
    section: (href) => href === path || path.startsWith(`${href}/`),
  };
}
