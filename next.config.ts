import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ✅ FIX: remove i18n (App Router doesn't support it)

  // experimental: {
  //   // ✅ fix cross-origin warning (optional)
  //   allowedDevOrigins: ["http://172.17.64.1"],
  // },

  async headers() {
    return [
      {
        // applies to ALL routes (including /en /th)
        source: "/(.*)",
        headers: [
          {
            key: "x-hello",
            value: "global",
          },
        ],
      },

      {
        // manual locale example
        source: "/th/with-locale-manual",
        headers: [
          {
            key: "x-hello",
            value: "thai-manual",
          },
        ],
      },

      {
        // specific route example
        source: "/th",
        headers: [
          {
            key: "x-hello",
            value: "thai-home",
          },
        ],
      },
    ];
  },
};

export default nextConfig;