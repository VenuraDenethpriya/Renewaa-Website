# Renewaa Energy Website

[![Build Website](https://github.com/Renewaa-Energy-SE/Website/actions/workflows/build.yml/badge.svg)](https://github.com/Renewaa-Energy-SE/Website/actions/workflows/build.yml)
[![Docker Deploy](https://github.com/Renewaa-Energy-SE/Website/actions/workflows/deploy.yml/badge.svg)](https://github.com/Renewaa-Energy-SE/Website/actions/workflows/deploy.yml)

This is the official website for Renewaa Energy, a Next.js project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

* npm
  ```sh
  npm install npm@latest -g
  ```

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/Renewaa-Energy-SE/Website.git
   ```
2. Install NPM packages
   ```sh
   npm install
   ```

### Development Server

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

### Build for Production

To create an optimized production build, run:

```bash
npm run build 
```
or 
```bash
next build 
```

Please Modify the next.config.ts to set the export type.

## Project Structure

The project follows a standard Next.js App Router structure:

*   `src/app/`: Contains the main application pages, layouts, and routing.
    *   `layout.tsx`: The root layout for the entire application.
    *   `page.tsx`: The main entry point and home page of the website.
*   `src/components/`: Contains all the reusable React components used throughout the application.
    *   `ui/`: Contains UI components like the carousel.
*   `src/lib/`: Contains utility functions and libraries.
*   `public/`: Contains static assets like images and fonts.
*   `next.config.ts`: The configuration file for Next.js.
*   `tsconfig.json`: The configuration file for TypeScript.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.


Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
