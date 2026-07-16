export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://akhilmakwana.vercel.app/sitemap.xml', // Apni live URL se replace karein
  }
}
