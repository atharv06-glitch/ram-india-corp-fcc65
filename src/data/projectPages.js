import { featuredProject, projectList } from './projects';

const swastika = projectList.find((p) => p.id === 'swastika');

export const projectPages = {
  'palm-drive': {
    name: 'Palm Drive',
    location: featuredProject.location,
    headline: 'A New Landmark.',
    description:
      'Thoughtfully designed 2 & 3 BHK homes in Kharadi, bringing together modern comforts, intelligent features and elevated living.',
    image: featuredProject.gallery[0],
    facts: [
      ['Configuration', featuredProject.config],
      ['Category', featuredProject.category],
      ['Status', featuredProject.status],
    ],
    enquiry: 'Palm Drive — Kharadi',
    reraNumber: featuredProject.reraNumber,
    qrImage: featuredProject.qrImage,
  },
  swastika: {
    name: 'Swastika',
    location: swastika.location,
    headline: 'Swastika Tower, Bibwewadi.',
    description:
      'A pioneering ultra-modernist high-rise in Bibwewadi, integrating the ancient symbol of prosperity and success.',
    image: { src: swastika.image, width: swastika.width, height: swastika.height, alt: swastika.alt },
    facts: [
      ['Residential', swastika.config],
      ['Commercial', 'Showrooms'],
      ['Status', swastika.status],
    ],
    enquiry: swastika.enquiryLabel,
    reraNumber: swastika.reraNumber,
    qrImage: swastika.qrImage,
  },
};
