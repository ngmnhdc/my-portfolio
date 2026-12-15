/** The /my-portfolio base path is applied only for GitHub Pages builds (npm run deploy). */
const isPages = process.env.GITHUB_PAGES === 'true'

/** Static export; served from / locally and under /my-portfolio on GitHub Pages. */
const nextConfig = {
  output: 'export',
  basePath: isPages ? '/my-portfolio' : '',
  assetPrefix: isPages ? '/my-portfolio/' : '',
  images: { unoptimized: true },
  trailingSlash: true,
  devIndicators: false, // hide the floating Next.js dev badge
  env: { NEXT_PUBLIC_BASE_PATH: isPages ? '/my-portfolio' : '' },
}

export default nextConfig
