// Links to any other path are placeholders that point at a home page section.
const PAGES = [
  '/about',
  '/projects',
  '/projects/palm-drive',
  '/projects/swastika',
  '/philosophy',
  '/nri-corner',
  '/careers',
  '/the-legacy',
  '/register-with-us',
  '/contact-us',
];

/**
 * Click handler for internal links: scrolls smoothly when the target is on the
 * current page, otherwise loads the page that holds it.
 */
export function goTo(e, { href, scrollTo }) {
  const path = href.split('#')[0];
  const isPage = PAGES.includes(path);
  const el = document.getElementById(scrollTo);

  if (el && (!isPage || window.location.pathname === path)) {
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else if (!isPage) {
    e.preventDefault();
    window.location.assign(`/#${scrollTo}`);
  }
}
