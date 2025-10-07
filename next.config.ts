import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  /* config options here */
  // experimental: {
  //   dynamicIO: true,
  //   authInterrupts: true,
  // },
  experimental: {
    useCache: true,   // ✅ bật tính năng "use cache"
  },
  async headers() {
    return [
      {
        source: '/videos/:path*',
        headers: [
          {
            key: 'Content-Type',
            value: 'video/mp4',
          },
        ],
      },
    ]
  },
}

export default nextConfig
