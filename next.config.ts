import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    '/api/espace-formateur/livret/[slug]': ['./src/private/livrets-ndrc/*.html'],
  },
};

export default nextConfig;
