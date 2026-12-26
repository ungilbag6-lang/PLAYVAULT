// The Base44 preview loads the app through a proxy on a different host/origin.
// Next's dev server only needs the extra origin in preview; everywhere else the
// config stays exactly as before.
const previewMode = process.env.BASE44_PREVIEW_MODE === '1';
const previewHost = process.env.BASE44_PUBLIC_HOST_SUFFIX
  ? `3000-${process.env.BASE44_PUBLIC_HOST_SUFFIX}`
  : null;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(previewMode && previewHost ? { allowedDevOrigins: [previewHost] } : {}),
};

export default nextConfig;
