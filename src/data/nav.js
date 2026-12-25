export const headerNav = [
  {
    label: 'About',
    href: '/about',
    scrollTo: 'overview',
    children: [
      { label: 'Company Overview', href: '/about#overview' },
      { label: 'Core Values', href: '/about#values' },
      { label: 'Leadership', href: '/about#leadership' },
      { label: 'Awards', href: '/about#awards' },
    ],
  },
  {
    label: 'Projects',
    href: '/projects',
    scrollTo: 'projects',
    children: [
      {
        label: 'Ongoing',
        href: '/projects#ongoing',
        children: [
          { label: 'Palm Drive', href: '/projects/palm-drive' },
          { label: 'Swastika', href: '/projects/swastika' },
        ],
      },
      { label: 'Completed', href: '/projects#completed' },
    ],
  },
  { label: 'Philosophy', href: '/philosophy', scrollTo: 'philosophy' },
  { label: 'Legacy', href: '/about#legacy', scrollTo: 'legacy' },
  { label: 'NRI Corner', href: '/nri-corner', scrollTo: 'contact' },
  { label: 'Careers', href: '/careers', scrollTo: 'contact' },
  { label: 'Contact', href: '/contact', scrollTo: 'contact' },
];

export const footerColumns = [
  {
    heading: 'ABOUT',
    links: [
      { label: 'Overview', href: '/about', scrollTo: 'overview' },
      { label: 'The Legacy', href: '/about#legacy', scrollTo: 'legacy' },
      { label: 'Leadership', href: '/about#leadership', scrollTo: 'leadership' },
      { label: 'Philosophy', href: '/philosophy', scrollTo: 'philosophy' },
      { label: 'CSR', href: '/philosophy#green-blueprint', scrollTo: 'green-blueprint' },
    ],
  },
  {
    heading: 'PROJECTS',
    links: [
      { label: 'Palm Drive', href: '/projects/palm-drive', scrollTo: 'projects' },
      { label: 'Swastika Residential', href: '/projects/swastika', scrollTo: 'projects' },
      { label: 'Swastika Commercial', href: '/projects/swastika', scrollTo: 'projects' },
      { label: 'Green Hive Plus', href: '/projects/green-hive-plus', scrollTo: 'projects' },
      { label: 'Completed Projects', href: '/projects#completed', scrollTo: 'completed-projects' },
    ],
  },
  {
    heading: 'EXPLORE',
    links: [
      { label: 'NRI Corner', href: '/nri-corner', scrollTo: 'contact' },
      { label: 'Careers', href: '/careers', scrollTo: 'contact' },
      { label: 'Blog', href: '/blog', scrollTo: 'who-we-are' },
      { label: 'Register With Us', href: '/contact', scrollTo: 'contact' },
      { label: 'Contact Us', href: '/contact', scrollTo: 'contact' },
    ],
  },
];

export const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy', scrollTo: 'contact' },
  { label: 'Terms of Use', href: '/terms-of-use', scrollTo: 'contact' },
  { label: 'Disclaimer', href: '/disclaimer', scrollTo: 'footer-disclaimer' },
  { label: 'Sitemap', href: '/sitemap.xml', isExternal: true },
];
