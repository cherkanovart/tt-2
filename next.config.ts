import type { NextConfig } from 'next';

const positiveIdPattern = '[1-9][0-9]*';
const postSource = `/post-:id(${positiveIdPattern})`;
const postDestination = '/posts/:id';

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  rewrites() {
    return [
      {
        source: postSource,
        destination: postDestination,
      },
      {
        source: `${postSource}-comments`,
        destination: `${postDestination}/comments`,
      },
    ];
  },
};

export default nextConfig;
