import type { SiteConfig } from '../shared/utils/config';

export const site: SiteConfig = {
  name: 'Chuck Allen Development',
  legalName: 'Chuck Allen Development',
  url: 'https://chuckallen.dev',
  locale: 'en_US',
  author: 'Chuck Allen',
  foundingDate: '2025',

  defaultTitle: 'Chuck Allen — Senior Web Developer & Technical Lead',
  defaultDescription: 'Senior developer specializing in Astro, Next.js, Vue, React, and Node. Data visualization, automation, scalable architecture, and serverless design for agencies and dev teams.',
  defaultOgImage: '/images/og-default.png',

  email: 'chuck@chuckallen.dev',
  phone: '7207847604',
  phoneFormatted: '(720) 784-7604',
  address: {
    street: '11479 Pine Dr',
    city: 'Parker',
    region: 'CO',
    postalCode: '80134',
    country: 'US',
  },

  careerStartYear: 2008,
  priceRange: '$$',
  calendly: 'https://calendly.com/chuck-allen-development/30min?timezone=America/Denver',
  timezone: 'America/Denver',
  turnstileSiteKey: '0x4AAAAAADoUBaBwjmsdmruu',
  gtmId: 'GTM-TPNHQVVD',

  geo: { latitude: 39.50749, longitude: -104.75993 },

  serviceAreaCities: [
    'Aurora', 'Denver', 'Parker', 'Boulder', 'Lakewood',
    'Englewood', 'Lone Tree', 'Centennial', 'Northglenn',
    'Castle Rock', 'Westminster', 'Highlands Ranch',
    'Colorado Springs', 'Castle Pines',
  ],

  naicsCode: '541511',

  openingHours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },

  knowsAbout: [
    'Web Development', 'Astro Framework', 'React', 'Next.js',
    'Vue.js', 'Node.js', 'Workflow Automation', 'API Integration',
    'Data Visualization', 'Serverless Architecture',
    'Cloudflare Workers', 'TypeScript',
  ],

  images: ['/images/og-default.png'],

  contactPoint: {
    telephone: '+17207847604',
    contactType: 'customer service',
    areaServed: 'US',
    availableLanguage: 'English',
  },

  navItems: [
    { label: 'Services', href: '/#services', children: [
      { label: 'Automation', href: '/services/automation/' },
      { label: 'API Integrations', href: '/services/api-integrations/' },
      { label: 'Data Visualization', href: '/services/data-visualization/' },
      { label: 'Data Tracking', href: '/services/data-tracking/' },
      { label: 'Custom Software', href: '/services/custom-software/' },
      { label: 'Website Design', href: '/services/website-design/' },
      { label: 'CMS Solutions', href: '/services/cms-solutions/' },
      { label: 'Performance', href: '/services/performance-optimization/' },
      { label: 'Rescue Projects', href: '/services/rescue-projects/' },
      { label: 'WordPress Migration', href: '/services/wordpress-migration/' },
    ]},
    { label: 'Work', href: '/#work' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/#contact' },
  ],

  legalLinks: [
    { label: 'Blog', href: '/blog' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Accessibility', href: '/accessibility' },
  ],

  socialLinks: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/stanleycallen/',
      icon: '<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/mrwpress',
      icon: '<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>',
    },
  ],

  sameAs: [
    'https://www.linkedin.com/in/stanleycallen/',
    'https://github.com/mrwpress',
  ],
} as const;
