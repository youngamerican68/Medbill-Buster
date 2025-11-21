/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000'],
    },
  },
  images: {
    domains: [
      // Add your Supabase storage domain here
      // e.g., 'your-project.supabase.co'
    ],
  },
};

module.exports = nextConfig;
