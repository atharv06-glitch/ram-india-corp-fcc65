import Home from './pages/Home';

// Every page but the home page is downloaded only when it is visited.
const page = (load) => () => load().then((m) => ({ Component: m.default }));
const project = (slug) => () =>
  import('./pages/ProjectDetail').then(({ default: ProjectDetail }) => ({
    element: <ProjectDetail slug={slug} />,
  }));

/**
 * Route table structured for growth:
 * Add future pages (About, Projects, ProjectDetail, NriCorner, Careers, Blog, Contact)
 * by creating the page component and swapping its element here.
 */
export const routes = [
  { path: '/', element: <Home /> },
  { path: '/about', lazy: page(() => import('./pages/About')) },
  { path: '/projects', lazy: page(() => import('./pages/Projects')) },
  { path: '/philosophy', lazy: page(() => import('./pages/Philosophy')) },
  { path: '/projects/palm-drive', lazy: project('palm-drive') },
  { path: '/projects/swastika', lazy: project('swastika') },
  { path: '/projects/:slug', element: <Home /> },
  { path: '/nri-corner', lazy: page(() => import('./pages/NriCorner')) },
  { path: '/careers', lazy: page(() => import('./pages/Careers')) },
  { path: '/blog', lazy: page(() => import('./pages/Blog')) },
  { path: '/contact-us', lazy: page(() => import('./pages/Contact')) },
  { path: '/the-legacy', lazy: page(() => import('./pages/Legacy')) },
  { path: '*', element: <Home /> },
];
