/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  poweredByHeader: false,
  turbopack: {},
  compiler: {
    removeConsole: false
  },
  webpack: (config, { isServer }) => {
    // Exclude .md files from being processed by Webpack
    config.module.rules.push({
      test: /\.md$/,
      loader: 'ignore-loader'
    });

    return config;
  }
};

module.exports = nextConfig;
