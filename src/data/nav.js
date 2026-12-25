const CSR = { label: 'CSR', href: '/philosophy#green-blueprint' };
const PALM_DRIVE = { label: 'Palm Drive', href: '/projects/palm-drive' };
const SWASTIKA_RESIDENTIAL = { label: 'Swastika Residential', href: '/projects/swastika' };
const SWASTIKA_COMMERCIAL = { label: 'Swastika Commercial', href: '/projects/swastika' };
const BLOG = { label: 'Blog', href: '/blog' };

export const headerNav = [
  {
    label: 'About Us',
    href: '/about',
    scrollTo: 'overview',
    children: [
      { label: 'Overview', href: '/about' },
      { label: 'The Legacy', href: '/the-legacy' },
      CSR,
    ],
  },
  {
    label: 'Projects',
    href: '/projects',
    scrollTo: 'ongoing',
    children: [
      {
        label: 'Ongoing',
        href: '/projects#ongoing',
        children: [SWASTIKA_RESIDENTIAL, SWASTIKA_COMMERCIAL, PALM_DRIVE],
      },
      { label: 'Completed', href: '/projects#completed' },
    ],
  },
  { label: 'Philosophy', href: '/philosophy', scrollTo: 'philosophy' },
  { label: 'Careers', href: '/careers', scrollTo: 'openings' },
  { label: 'NRI Corner', href: '/nri-corner', scrollTo: 'buying-guide' },
  BLOG,
  { label: 'Register With Us', href: '/contact-us', scrollTo: 'contact' },
];

export const contactLink = { label: 'Contact us', href: '/contact-us', scrollTo: 'contact' };

export const footerColumns = [
  {
    heading: 'ABOUT',
    links: [
      { label: 'Overview', href: '/about', scrollTo: 'overview' },
      { label: 'The Legacy', href: '/the-legacy', scrollTo: 'journey' },
      { label: 'Leadership', href: '/about#leadership', scrollTo: 'leadership' },
      { label: 'Philosophy', href: '/philosophy', scrollTo: 'philosophy' },
      { ...CSR, scrollTo: 'green-blueprint' },
    ],
  },
  {
    heading: 'PROJECTS',
    links: [
      { ...PALM_DRIVE, scrollTo: 'ongoing' },
      { ...SWASTIKA_RESIDENTIAL, scrollTo: 'ongoing' },
      { ...SWASTIKA_COMMERCIAL, scrollTo: 'ongoing' },
      { label: 'Green Hive Plus', href: '/projects#ongoing', scrollTo: 'ongoing' },
      { label: 'Completed Projects', href: '/projects#completed', scrollTo: 'completed' },
    ],
  },
  {
    heading: 'EXPLORE',
    links: [
      { label: 'NRI Corner', href: '/nri-corner', scrollTo: 'buying-guide' },
      { label: 'Careers', href: '/careers', scrollTo: 'openings' },
      { ...BLOG, scrollTo: 'blog' },
      { label: 'Register With Us', href: '/contact-us', scrollTo: 'contact' },
      { label: 'Contact Us', href: '/contact-us', scrollTo: 'contact' },
    ],
  },
];

export const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy', scrollTo: 'contact' },
  { label: 'Terms of Use', href: '/terms-of-use', scrollTo: 'contact' },
  { label: 'Disclaimer', href: '/disclaimer', scrollTo: 'footer-disclaimer' },
  { label: 'Sitemap', href: '/sitemap.xml', isExternal: true },
];

/** Attributes for links that leave this site. */
export const externalProps = (link) =>
  link.isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {};
