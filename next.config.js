/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.DEVNOFLOW_VPS === "1" ? { output: "standalone" } : {}),
};

module.exports = nextConfig;
