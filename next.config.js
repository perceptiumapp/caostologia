/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Necessário para Docker - gera build standalone
  output: 'standalone',

  // Configurações de imagens
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },

  // Rewrite /images/* para Supabase Storage (imagens gerenciadas pelo admin)
  async rewrites() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://wlgvyvwamzhoajpqhdak.supabase.co'
    return [
      {
        source: '/images/:path*',
        destination: `${supabaseUrl}/storage/v1/object/public/images/:path*`,
      },
    ]
  },
}

module.exports = nextConfig
