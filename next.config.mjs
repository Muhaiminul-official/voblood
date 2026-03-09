/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  webpack: (config, { isServer }) => {
    // Prevent Node.js modules from being bundled in Edge Runtime
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        bcryptjs: false,
        jsonwebtoken: false,
        mongoose: false,
      };
    }
    return config;
  },
}

export default nextConfig
