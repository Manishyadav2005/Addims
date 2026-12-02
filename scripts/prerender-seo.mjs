import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const SITE_URL = 'https://addims.com';
const OG_IMAGE_URL = `${SITE_URL}/og-addims.png`;

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'ADDIMS',
  alternateName: 'ADDIMS Digital Technology Studio',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/favicon.svg`,
  },
  image: OG_IMAGE_URL,
  slogan: 'Ideas. Built Forward.',
  description:
    'ADDIMS is an online-first digital technology and software development company building custom software, web and mobile applications, AI automation solutions, and digital growth systems for businesses in India and worldwide.',
  email: 'msproject9918@gmail.com',
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'Place', name: 'Worldwide' },
  ],
  founder: [
    { '@type': 'Person', name: 'Aditya Jaiswal', jobTitle: 'Co-Founder & CEO' },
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
  sameAs: [
    'https://linkedin.com/company/addims',
    'https://facebook.com/addims',
    'https://youtube.com/@addims',
    'https://instagram.com/addims',
    'https://x.com/addims',
  ],
};

function breadcrumb(items) {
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

const ROUTES = [
  {
    file: 'index.html',
    title: 'ADDIMS — Custom Software, Web & AI Solutions in India',
    description:
      'ADDIMS builds custom software, web and mobile apps, CRM/ERP systems, AI automation, and digital growth solutions for India and global clients.',
    keywords:
      'ADDIMS, software development company in India, custom software development, website development services, web application development, mobile application development, AI automation services, artificial intelligence solutions, business automation solutions, full-stack development services, digital transformation services',
    canonical: `${SITE_URL}/`,
    schemas: [
      ORGANIZATION_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'ADDIMS — Ideas. Built Forward.',
        url: `${SITE_URL}/`,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}/#services`,
        serviceType: 'Custom Software Development, Web & Mobile Apps, AI Automation & Digital Growth',
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: [
          { '@type': 'Country', name: 'India' },
          { '@type': 'Place', name: 'Worldwide' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'ADDIMS Technology & Digital Growth Services',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Software Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Business Management Systems (CRM & ERP)' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web & Mobile Application Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI & Intelligent Automation Solutions' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Healthcare & Hospitality Systems' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Digital Growth, OTA & Branding Solutions' } },
          ],
        },
      },
    ],
    bodyHtml: `
      <main id="addims-prerender" style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:48px 24px;color:#0f172a;background:#f8f7f4;">
        <header>
          <p><strong>ADDIMS</strong> — Ideas. Built Forward.</p>
          <h1>ADDIMS — Custom Software Development, Web &amp; Mobile Apps, and AI Automation Solutions in India</h1>
          <p>ADDIMS builds practical digital products, enterprise CRM/ERP platforms, healthcare and hospitality software, AI automation systems, and digital growth solutions for businesses in India and worldwide.</p>
          <nav aria-label="Primary">
            <a href="/">Home</a> | <a href="/about">About</a> | <a href="/projects">Projects</a> | <a href="/team">Our Team</a>
          </nav>
        </header>
        <section>
          <h2>Engineered For Business — Core Services</h2>
          <ul>
            <li><strong>Business Management:</strong> Custom CRM, ERP, workflow automation, business analytics, and multi-branch operations platforms.</li>
            <li><strong>Healthcare Systems:</strong> Smart EHR telemetry, doctor queues, appointments, billing, and clinical management software.</li>
            <li><strong>Hotel Management:</strong> Room booking, guest portals, contactless check-in, and hospitality revenue reporting.</li>
            <li><strong>Restaurant &amp; Billing:</strong> Cloud POS, KDS inventory, split billing, and GST invoicing systems.</li>
            <li><strong>AI &amp; Intelligent Systems:</strong> Autonomous AI agents, document parsing, predictive copilots, and NLP chatbots.</li>
            <li><strong>Web &amp; Digital Solutions:</strong> Full-stack React/Next.js web applications, mobile apps, and SEO-optimized platforms.</li>
            <li><strong>OTA &amp; Hospitality Growth:</strong> OTA registration, property listings, channel management, and booking growth.</li>
            <li><strong>Digital Growth &amp; Online Management:</strong> Google Business Profile management, social media, local SEO, and online reputation management.</li>
            <li><strong>Branding &amp; Creative Solutions:</strong> Brand identity, graphic design, content creation, and marketing creatives.</li>
            <li><strong>Custom Software &amp; Ecosystems:</strong> Tailored logic, API integrations, and scalable cloud architecture.</li>
          </ul>
        </section>
        <section>
          <h2>Meet Our Founders</h2>
          <p>Led by Co-Founder &amp; CEO Aditya Jaiswal and Co-Founder &amp; CTO Manish Yadav.</p>
          <p>MSME Registered Enterprise • Udyam Reg. No.: UDYAM-UP-47-0066320</p>
        </section>
        <footer>
          <p>Contact: <a href="mailto:msproject9918@gmail.com">msproject9918@gmail.com</a> | <a href="tel:+919250710533">+91 9250710533</a> | <a href="tel:+916390496008">+91 6390496008</a></p>
          <p>© 2026 ADDIMS. All Rights Reserved.</p>
        </footer>
      </main>`,
  },
  {
    file: 'about.html',
    title: 'About ADDIMS — Software & Digital Engineering Studio',
    description:
      'Meet ADDIMS, an MSME-registered engineering studio led by Aditya Jaiswal and Manish Yadav, building custom software, AI workflows, and scalable platforms.',
    keywords:
      'About ADDIMS, technology consulting, custom software engineering India, Aditya Jaiswal, Manish Yadav, digital transformation services',
    canonical: `${SITE_URL}/about`,
    schemas: [
      ORGANIZATION_SCHEMA,
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
    bodyHtml: `
      <main id="addims-prerender" style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:48px 24px;color:#0f172a;background:#f8f7f4;">
        <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>About</span></nav>
        <h1>About ADDIMS — Custom Software Development &amp; Technology Consulting Studio</h1>
        <p>ADDIMS turns operational challenges into reliable digital systems around the way businesses actually work. From custom software engineering and applied AI automation to enterprise scalability, every system is purpose-built.</p>
        <h2>Meet Our Founders</h2>
        <p>Aditya Jaiswal (Co-Founder &amp; CEO) and Manish Yadav (Co-Founder &amp; CTO).</p>
        <p>MSME Registered Enterprise • Udyam Reg. No.: UDYAM-UP-47-0066320</p>
      </main>`,
  },
  {
    file: 'projects.html',
    title: 'Projects & Case Studies — Custom Software & AI | ADDIMS',
    description:
      'Explore ADDIMS case studies in business CRM/ERP, healthcare software, hotel booking systems, restaurant cloud POS, AI automation, and web apps.',
    keywords:
      'ADDIMS projects, software portfolio India, custom software case studies, CRM ERP solutions, AI automation projects, web application development',
    canonical: `${SITE_URL}/projects`,
    schemas: [
      ORGANIZATION_SCHEMA,
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/projects' },
      ]),
    ],
    bodyHtml: `
      <main id="addims-prerender" style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:48px 24px;color:#0f172a;background:#f8f7f4;">
        <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>Projects</span></nav>
        <h1>Engineered Systems &amp; Case Studies — ADDIMS</h1>
        <p>Explore production-deployed business management systems, healthcare platforms, hotel booking software, restaurant cloud POS, AI automation tools, and custom web applications built by ADDIMS.</p>
      </main>`,
  },
  {
    file: 'showcase.html',
    title: 'Projects & Case Studies — Custom Software & AI | ADDIMS',
    description:
      'Explore ADDIMS case studies in business CRM/ERP, healthcare software, hotel booking systems, restaurant cloud POS, AI automation, and web apps.',
    keywords:
      'ADDIMS projects, software portfolio India, custom software case studies, CRM ERP solutions, AI automation projects',
    canonical: `${SITE_URL}/projects`,
    schemas: [
      ORGANIZATION_SCHEMA,
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/projects' },
      ]),
    ],
    bodyHtml: `
      <main id="addims-prerender" style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:48px 24px;color:#0f172a;background:#f8f7f4;">
        <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/projects">Projects</a></nav>
        <h1>Engineered Systems &amp; Case Studies — ADDIMS</h1>
        <p>Explore production-deployed software platforms and digital products engineered by ADDIMS.</p>
      </main>`,
  },
  {
    file: 'team.html',
    title: 'Our Team — Engineers, Designers & Strategists | ADDIMS',
    description:
      'Meet the full-stack developers, mobile engineers, UI/UX designers, and business growth specialists driving ADDIMS technology and client delivery.',
    keywords:
      'ADDIMS team, full-stack developers India, software engineers, Flutter developers, digital growth specialists',
    canonical: `${SITE_URL}/team`,
    schemas: [
      ORGANIZATION_SCHEMA,
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Our Team', path: '/team' },
      ]),
    ],
    bodyHtml: `
      <main id="addims-prerender" style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:48px 24px;color:#0f172a;background:#f8f7f4;">
        <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>Our Team</span></nav>
        <h1>Our Team — ADDIMS</h1>
        <p>Meet the full-stack software developers, mobile application engineers, UI/UX designers, and business growth strategists behind ADDIMS.</p>
      </main>`,
  },
];

function escapeHtmlAttr(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHtmlForRoute(baseHtml, route) {
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(route.title)}</title>`);
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(route.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtmlAttr(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${escapeHtmlAttr(route.keywords)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(route.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(route.description)}" />`
  );

  // Replace existing JSON-LD scripts with route-specific schemas
  html = html.replace(
    /\s*<script\s+type="application\/ld\+json"\s+data-addims-seo-ld="true">[\s\S]*?<\/script>/gi,
    ''
  );
  const jsonLdScripts = route.schemas
    .map(
      (schema) =>
        `    <script type="application/ld+json" data-addims-seo-ld="true">${JSON.stringify(schema)}</script>`
    )
    .join('\n');
  html = html.replace('</head>', `${jsonLdScripts}\n  </head>`);

  // Inject semantic fallback inside #root (cleanly replaced by React createRoot on client mount)
  html = html.replace('<div id="root"></div>', `<div id="root">${route.bodyHtml}</div>`);

  return html;
}

const baseIndexPath = path.join(DIST_DIR, 'index.html');
if (!fs.existsSync(baseIndexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseIndexPath, 'utf8');

for (const route of ROUTES) {
  const outPath = path.join(DIST_DIR, route.file);
  const rendered = buildHtmlForRoute(baseHtml, route);
  fs.writeFileSync(outPath, rendered, 'utf8');
  console.log(`Prerendered SEO HTML: ${route.file} -> canonical ${route.canonical}`);
}
