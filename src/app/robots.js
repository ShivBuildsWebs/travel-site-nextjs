// File: src/app/robots.js

export default function robots() {
  return {
    rules: [
      {
        userAgent: ['Googlebot', 'Googlebot-Image', 'Googlebot-Mobile'],
        allow: ['/', '/*.js', '/*.css'],
        disallow: ['/admin', '/api', '/private', '/*?*sort=', '/*?*page='],
        crawlDelay: 0,
        userAgent: 'Googlebot',
      },
      {
        userAgent: 'Bingbot',
        allow: ['/', '/*.js', '/*.css'],
        disallow: ['/admin', '/api', '/private'],
        crawlDelay: 1,
      },
      {
        userAgent: '*',
        allow: ['/', '/*.js', '/*.css', '/gallery', '/accommodations', '/treks'],
        disallow: ['/admin', '/api', '/private', '/debug', '/.next'],
        crawlDelay: 1,
      },
    ],
    sitemap: 'https://himalyantrails.com/sitemap.xml',
    host: 'https://himalyantrails.com',
  };
}