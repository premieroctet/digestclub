const { withSentryConfig } = require('@sentry/nextjs/config');
const { withContentlayer } = require('next-contentlayer');
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  serverExternalPackages: ['mjml', '@faire/mjml-react'],
  reactStrictMode: false,
};

module.exports = withBundleAnalyzer(
  withContentlayer(
    withSentryConfig(nextConfig, {
      org: 'premier-octet-z6',
      project: 'digestclub',
      silent: true,
      widenClientFileUpload: true,
      webpack: {
        treeshake: { removeDebugLogging: true },
      },
    })
  )
);
