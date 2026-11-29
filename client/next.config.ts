import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.29.186"],
  // forwards /api requests to the Express server
  rewrites() {
    return Promise.resolve([
      { source: "/api/:path*", destination: "http://localhost:5000/:path*" },
    ])
  },
}

export default nextConfig
