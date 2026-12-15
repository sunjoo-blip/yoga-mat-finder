import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // 매트 퀴즈가 / 에 있던 시절 공유 링크(/?a=…&n=…) → /mat 로 (쿼리는 그대로 따라감)
      { source: "/", has: [{ type: "query", key: "a" }], destination: "/mat", permanent: false },
    ];
  },
};

export default nextConfig;
