/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: '/testimonials', destination: '/reviews', permanent: true },
      { source: '/edit-site', destination: '/dashboard?tab=website', permanent: false },
      { source: '/admin', destination: '/admin/dashboard', permanent: false },
      { source: '/admin/plans', destination: '/admin/dashboard/content/pricing', permanent: false },
      { source: '/owner', has: [{ type: 'query', key: 'tab', value: 'authors' }], destination: '/admin/dashboard/authors', permanent: false },
      { source: '/owner', has: [{ type: 'query', key: 'tab', value: 'plans' }], destination: '/admin/dashboard/content/pricing', permanent: false },
      { source: '/owner', destination: '/admin/dashboard', permanent: false },
    ]
  },
  async headers() {
    return [
      { source: '/:dir(books|fonts|aria|sneak-peek|tools)/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
      { source: '/hero.mp4', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
    ]
  },
}
export default nextConfig
