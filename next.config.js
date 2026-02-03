/** @type {import('next').NextConfig} */
let supabaseHost = 'placeholder.supabase.co'
try {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (url) supabaseHost = new URL(url).hostname
} catch {}

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: supabaseHost, pathname: '/storage/v1/object/public/**' },
      { protocol: 'http', hostname: 'localhost', pathname: '/**' },
    ],
  },
}

module.exports = nextConfig
