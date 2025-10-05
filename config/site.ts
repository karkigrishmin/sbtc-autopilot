export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: 'sBTC Autopilot',
  description:
    'AI-powered Bitcoin DeFi portfolio manager for the Stacks blockchain',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  ogImage: '/og-image.png',
  links: {
    twitter: 'https://twitter.com',
    github: 'https://github.com',
    docs: '/docs',
  },
};
