/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Every slot in lib/site-data.ts now points to a real local photo under
    // /public/images — no remote image domains are needed. If a future
    // section ever needs a placeholder again (via placeholderImage() in
    // lib/site-data.ts), add picsum.photos back here.
  },
};

module.exports = nextConfig;
