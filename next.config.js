/** @type {import('next').NextConfig} */
const nextConfig = { output: 'export', trailingSlash: true, images: { unoptimized: true }, basePath: process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? '/gag2guide' };
module.exports = nextConfig;
