/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
      };
    }
    // Bỏ qua parse các file .mjs/.wasm gây Syntax Error của onnxruntime-web
    config.module.rules.push({
      test: /\.mjs$/,
      include: /node_modules/,
      type: "javascript/auto",
    });
    return config;
  },
  experimental: {
    serverComponentsExternalPackages: ["onnxruntime-node", "onnxruntime-web"],
  },
};

export default nextConfig;