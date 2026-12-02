import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // o endereço da Vercel leva para o domínio oficial (o login só funciona lá).
  // O webhook da Kiwify continua chegando pelo endereço da Vercel.
  async redirects() {
    return [
      {
        source: "/:path((?!api/kiwify).*)",
        has: [{ type: "host", value: "grafico-croche.vercel.app" }],
        destination: "https://www.desenhoemcroche.com/:path",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
