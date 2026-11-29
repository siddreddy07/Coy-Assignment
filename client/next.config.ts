import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // forwards /api requests to the Express server
  rewrites() {
    return Promise.resolve([
      { source: "/api/:path*", destination: "http://localhost:5000/:path*" },
    ])
  },
  devIndicators:false
}

export default nextConfig
