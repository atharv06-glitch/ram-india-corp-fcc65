const CSR = { label: 'CSR', href: '/philosophy#green-blueprint' };
const PALM_DRIVE = { label: 'Palm Drive', href: '/projects/palm-drive' };
const SWASTIKA_RESIDENTIAL = { label: 'Swastika Residential', href: '/projects/swastika' };
const SWASTIKA_COMMERCIAL = { label: 'Swastika Commercial', href: '/projects/swastika' };
const BLOG = { label: 'Blog', href: '/blog' };

export const headerNav = [
  {
    label: 'About',
    href: '/about',
    scrollTo: 'overview',
    children: [
      { label: 'Company Overview', href: '/about#overview' },
      { label: 'Vision & Mission', href: '/about#vision' },
      { label: 'Core Values', href: '/about#values' },
      { label: 'Leadership', href: '/about#leadership' },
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
  {
    label: 'Philosophy',
    href: '/philosophy',
    scrollTo: 'philosophy',
    children: [
      { label: 'Our Philosophy', href: '/philosophy#our-philosophy' },
      { label: 'Our Approach', href: '/philosophy#approach' },
      { label: 'The Green Blueprint', href: '/philosophy#green-blueprint' },
    ],
  },
  {
    label: 'Legacy',
    href: '/the-legacy',
    scrollTo: 'journey',
    children: [
      { label: 'Our Journey', href: '/the-legacy#journey' },
      { label: 'Awards & Recognition', href: '/the-legacy#awards' },
    ],
  },
  {
    label: 'NRI Corner',
    href: '/nri-corner',
    scrollTo: 'buying-guide',
    children: [
      { label: 'Your Home in Pune', href: '/nri-corner#home-in-pune' },
      { label: 'Property Buying Guide', href: '/nri-corner#buying-guide' },
      { label: 'Why Ram India Corp', href: '/nri-corner#why-us' },
    ],
  },
  {
    label: 'Careers',
    href: '/careers',
    scrollTo: 'openings',
    children: [
      { label: 'Life at Ram India Corp', href: '/careers#life' },
      { label: 'Current Openings', href: '/careers#openings' },
      { label: 'Submit Your CV', href: '/careers#submit-cv' },
    ],
  },
  { label: 'Contact', href: '/contact-us', scrollTo: 'contact' },
];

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
