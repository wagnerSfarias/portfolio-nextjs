import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: false,
   images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'github.com/wagnerSfarias/images/blob/main',
          port: '',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'github.com',
          port: '',
          pathname: '/**',
        }
      ]
  }
};
// "https://github.com/wagnerSfarias/images/blob/main/img-portfolio/car.png?raw=true"
export default nextConfig;
// "https://github.com/wagnerSfarias/images/blob/main/img-portfolio/weather.png?raw=true"