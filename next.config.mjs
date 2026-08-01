import BuilderDevTools from "@builder.io/dev-tools/next";

if (process.env.NODE_ENV === "development") {
  const { setupDevPlatform } = await import("@cloudflare/next-on-pages/next-dev");
  await setupDevPlatform();
}

/** @type {import('next').NextConfig} */
const nextConfig = BuilderDevTools()({});

export default nextConfig;
