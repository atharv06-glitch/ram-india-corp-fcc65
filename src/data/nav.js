// Menu structure and link targets follow ramindiacorp.com.
const CSR = { label: 'CSR', href: 'https://mayacharity.com/', isExternal: true };
const PALM_DRIVE = { label: 'Palm Drive', href: 'https://palmdrivehomes.com/', isExternal: true };
const SWASTIKA_COMMERCIAL = {
  label: 'Swastika Commercial',
  href: 'https://swastikashowrooms.in/',
  isExternal: true,
};
const SWASTIKA_RESIDENTIAL = { label: 'Swastika Residential', href: '/projects/swastika' };
// Still served by the current WordPress site; move the posts across before the domain switches.
const BLOG = { label: 'Blog', href: 'https://ramindiacorp.com/blog/', isExternal: true };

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
  { label: 'Register With Us', href: '/register-with-us', scrollTo: 'register' },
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
      CSR,
    ],
  },
  {
    heading: 'PROJECTS',
    links: [
      PALM_DRIVE,
      { ...SWASTIKA_RESIDENTIAL, scrollTo: 'ongoing' },
      SWASTIKA_COMMERCIAL,
      { label: 'Green Hive Plus', href: '/projects#ongoing', scrollTo: 'ongoing' },
      { label: 'Completed Projects', href: '/projects#completed', scrollTo: 'completed' },
    ],
  },
  {
    heading: 'EXPLORE',
    links: [
      { label: 'NRI Corner', href: '/nri-corner', scrollTo: 'buying-guide' },
      { label: 'Careers', href: '/careers', scrollTo: 'openings' },
      BLOG,
      { label: 'Register With Us', href: '/register-with-us', scrollTo: 'register' },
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
