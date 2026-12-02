export const SITE_NAME = 'ADDIMS';
export const SITE_TAGLINE = 'Ideas. Built Forward.';
export const SITE_URL = 'https://addims.com';
export const OG_IMAGE_URL = `${SITE_URL}/og-addims.png`;
export const LOGO_URL = `${SITE_URL}/favicon.svg`;

export const DEFAULT_SOCIAL_PROFILES = [
  'https://linkedin.com/company/addims',
  'https://facebook.com/addims',
  'https://youtube.com/@addims',
  'https://instagram.com/addims',
  'https://x.com/addims',
];

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string;
  robots?: string;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  jsonLd?: Record<string, unknown>[];
}

export const SERVICE_OFFERINGS = [
  {
    name: 'Custom Software Development',
    description:
      'Bespoke enterprise software architectures, tailored business logic, API integrations, and scalable cloud systems engineered for operational workflows.',
    serviceType: 'Custom Software Development',
  },
  {
    name: 'Business Management Systems (CRM & ERP)',
    description:
      'Unified business management platforms connecting customers, operations, teams, multi-branch workflows, and analytics.',
    serviceType: 'Enterprise Software & Business Automation',
  },
  {
    name: 'Web & Mobile Application Development',
    description:
      'Full-stack React and TypeScript web applications, mobile application development for iOS and Android, and high-performance digital platforms.',
    serviceType: 'Web & Mobile Application Development',
  },
  {
    name: 'AI & Intelligent Automation Solutions',
    description:
      'AI assistants, NLP chatbots, document parsing, and autonomous workflow automation solutions that streamline business operations.',
    serviceType: 'Artificial Intelligence & Automation Services',
  },
  {
    name: 'Healthcare & Hospitality Systems',
    description:
      'Clinical EHR and appointment systems, hotel booking and room management software, and cloud restaurant POS and GST billing solutions.',
    serviceType: 'Industry Digital Platforms',
  },
  {
    name: 'Digital Growth, OTA & Branding Solutions',
    description:
      'OTA registrations and channel management, Google Business Profile optimization, local SEO, social media management, and brand identity design.',
    serviceType: 'Digital Transformation & Growth Services',
  },
];

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'ADDIMS Digital Technology Studio',
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
    },
    image: OG_IMAGE_URL,
    slogan: SITE_TAGLINE,
    description:
      'ADDIMS is an online-first digital technology and software development company building custom software, web and mobile applications, AI automation solutions, and digital growth systems for businesses in India and worldwide.',
    email: 'msproject9918@gmail.com',
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    founder: [
      {
        '@type': 'Person',
        name: 'Aditya Jaiswal',
        jobTitle: 'Co-Founder & CEO',
      },
      {
        '@type': 'Person',
        name: 'Manish Yadav',
        jobTitle: 'Co-Founder & CTO',
        sameAs: ['https://www.linkedin.com/in/manish-yadav-644062267/', 'https://manish.page/'],
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+91-9250710533',
        contactType: 'customer service',
        email: 'msproject9918@gmail.com',
        areaServed: ['IN', 'Worldwide'],
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+91-6390496008',
        contactType: 'technical support',
        email: 'msproject9918@gmail.com',
        areaServed: ['IN', 'Worldwide'],
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    sameAs: DEFAULT_SOCIAL_PROFILES,
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: `${SITE_NAME} — ${SITE_TAGLINE}`,
    url: `${SITE_URL}/`,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en',
  };
}

export function buildServiceCatalogSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/#services`,
    serviceType: 'Custom Software Development, Web & Mobile Apps, AI Automation & Digital Growth',
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'ADDIMS Technology & Digital Growth Services',
      itemListElement: SERVICE_OFFERINGS.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
          serviceType: service.serviceType,
        },
      })),
    },
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

export const HOME_SEO: SeoMetadata = {
  title: 'ADDIMS — Custom Software, Web & AI Solutions in India',
  description:
    'ADDIMS builds custom software, web and mobile apps, CRM/ERP systems, AI automation, and digital growth solutions for India and global clients.',
  canonicalPath: '/',
  keywords:
    'ADDIMS, software development company in India, custom software development, website development services, web application development, mobile application development, AI automation services, artificial intelligence solutions, business automation solutions, full-stack development services, digital transformation services',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  ogType: 'website',
  jsonLd: [buildOrganizationSchema(), buildWebSiteSchema(), buildServiceCatalogSchema()],
};

export const ABOUT_SEO: SeoMetadata = {
  title: 'About ADDIMS — Software & Digital Engineering Studio',
  description:
    'Meet ADDIMS, an MSME-registered engineering studio led by Aditya Jaiswal and Manish Yadav, building custom software, AI workflows, and scalable platforms.',
  canonicalPath: '/about',
  keywords:
    'About ADDIMS, technology consulting, custom software engineering India, Aditya Jaiswal, Manish Yadav, digital transformation services',
  robots: 'index, follow, max-image-preview:large',
  ogType: 'website',
  jsonLd: [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ]),
  ],
};

export const PROJECTS_SEO: SeoMetadata = {
  title: 'Projects & Case Studies — Custom Software & AI | ADDIMS',
  description:
    'Explore ADDIMS case studies in business CRM/ERP, healthcare software, hotel booking systems, restaurant cloud POS, AI automation, and web apps.',
  canonicalPath: '/projects',
  keywords:
    'ADDIMS projects, software portfolio India, custom software case studies, CRM ERP solutions, AI automation projects, web application development',
  robots: 'index, follow, max-image-preview:large',
  ogType: 'website',
  jsonLd: [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
    ]),
  ],
};

export const TEAM_SEO: SeoMetadata = {
  title: 'Our Team — Engineers, Designers & Strategists | ADDIMS',
  description:
    'Meet the full-stack developers, mobile engineers, UI/UX designers, and business growth specialists driving ADDIMS technology and client delivery.',
  canonicalPath: '/team',
  keywords:
    'ADDIMS team, full-stack developers India, software engineers, Flutter developers, digital growth specialists',
  robots: 'index, follow, max-image-preview:large',
  ogType: 'website',
  jsonLd: [
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Our Team', path: '/team' },
    ]),
  ],
};

export const ADMIN_NOINDEX_SEO: SeoMetadata = {
  title: 'ADDIMS Admin Studio',
  description: 'Private administration portal for ADDIMS.',
  canonicalPath: '/admin',
  robots: 'noindex, nofollow',
};
