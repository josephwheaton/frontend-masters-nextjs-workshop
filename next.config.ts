import { dirname } from "node:path";
import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  turbopack: {
    root: dirname(__filename),
  },
  images: {
    remotePatterns: [
      // new URL(process.env.BLOB_BASE_URL as string),
      ...(process.env.BLOB_BASE_URL
        ? [
            {
              protocol: new URL(process.env.BLOB_BASE_URL).protocol.replace(':', '') as 'http' | 'https',
              hostname: new URL(process.env.BLOB_BASE_URL).hostname,
            },
          ]
        : []),
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
    ],
  },
};

export default nextConfig;
