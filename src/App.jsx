import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Philosophy from './pages/Philosophy';
import NriCorner from './pages/NriCorner';
import Careers from './pages/Careers';
import ProjectDetail from './pages/ProjectDetail';
import Legacy from './pages/Legacy';
import Register from './pages/Register';
import Contact from './pages/Contact';

/**
 * Route table structured for growth:
 * Add future pages (About, Projects, ProjectDetail, NriCorner, Careers, Blog, Contact)
 * by creating the page component and swapping its element here.
 */
export const routes = [
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/projects', element: <Projects /> },
  { path: '/philosophy', element: <Philosophy /> },
  { path: '/projects/palm-drive', element: <ProjectDetail slug="palm-drive" /> },
  { path: '/projects/swastika', element: <ProjectDetail slug="swastika" /> },
  { path: '/projects/:slug', element: <Home /> },
  { path: '/nri-corner', element: <NriCorner /> },
  { path: '/careers', element: <Careers /> },
  { path: '/blog', element: <Home /> },
  { path: '/contact-us', element: <Contact /> },
  { path: '/the-legacy', element: <Legacy /> },
  { path: '/register-with-us', element: <Register /> },
  { path: '*', element: <Home /> },
];
