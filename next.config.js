/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx'],
  async redirects() {
    return [
      {
        source: '/cursor-hooks-json-schema-payload-reference',
        destination: '/blog/cursor-hooks-json-guide',
        permanent: true,
      },
      {
        // A link in the wild was pasted with a trailing parenthesis.
        source: '/blog/harness2-google-recursive-agent-harness\\)',
        destination: '/blog/harness2-google-recursive-agent-harness',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/blog/:slug.md',
        destination: '/api/blog/:slug/markdown',
      },
    ];
  },
};

module.exports = nextConfig;
