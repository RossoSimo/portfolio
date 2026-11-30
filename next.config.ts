import createMDX from '@next/mdx'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  // Every route is prerendered, so the site ships as plain files served by nginx.
  output: 'export',
  // The image optimizer needs a Node server; static export serves images as-is.
  images: { unoptimized: true },
}

const withMDX = createMDX({})

export default withMDX(nextConfig)
