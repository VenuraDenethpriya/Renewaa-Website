// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   output: 'export',
//   // output: 'standalone',
//   trailingSlash: true,
//   async headers() {
//     return [
//       {
//         source: '/(.*)',
//         headers: [
//           {
//             key: 'Content-Type',
//             value: 'text/html; charset=utf-8',
//           },
//         ],
//       },
//     ]
//   },
//     async redirects() {
//       return [
//         {
//           source: '/:path*',
//           has: [{ type: 'host', value: 'www.renewaa.com' }],
//           destination: 'https://renewaa.com/:path*',
//           permanent: true,
//         },
//       ];
//     },
//   images: {
//     unoptimized: true,
//   },
// };

// module.exports = nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true, 
  images: {
    unoptimized: true, 
  }
};

module.exports = nextConfig;