import type { NextConfig } from 'next';
import { getPostPaths } from './src/features/posts/post-paths.ts';

const POSITIVE_ID_PATTERN = '[1-9][0-9]*';
const POST_PUBLIC_PATHS = getPostPaths(':id');
const POST_APP_PATH = '/posts/:id';

const POST_ROUTES = [
  { publicPath: POST_PUBLIC_PATHS.post, appPath: POST_APP_PATH },
  {
    publicPath: POST_PUBLIC_PATHS.comments,
    appPath: `${POST_APP_PATH}/comments`,
  },
];

function withPostIdPattern(path: string) {
  return path.replace(':id', `:id(${POSITIVE_ID_PATTERN})`);
}

const nextConfig: NextConfig = {
  experimental:
    process.env.FOLIO_TEST === '1'
      ? { isrFlushToDisk: false, fetchCacheKeyPrefix: 'test' }
      : {},
  output: process.env.FOLIO_STANDALONE_BUILD === '1' ? 'standalone' : undefined,
  turbopack: { root: process.cwd() },
  redirects() {
    return POST_ROUTES.map(({ publicPath, appPath }) => ({
      source: withPostIdPattern(appPath),
      destination: publicPath,
      permanent: true,
    }));
  },
  rewrites() {
    return POST_ROUTES.map(({ publicPath, appPath }) => ({
      source: withPostIdPattern(publicPath),
      destination: appPath,
    }));
  },
};

export default nextConfig;
