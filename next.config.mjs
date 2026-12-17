/** @type {import('next').NextConfig} */

// STATIC_EXPORT=1 genera un sitio estático en out/ para publicarlo dentro del
// portafolio (subcarpeta BASE_PATH). Sin la variable, la configuración es la
// de siempre (Vercel / servidor Node).
const isExport = process.env.STATIC_EXPORT === '1';
const basePath = isExport ? (process.env.BASE_PATH ?? '/demos/hackathon-rimac') : '';

const nextConfig = isExport
    ? {
        output: 'export',
        basePath,
        trailingSlash: true,
        images: {
            // next/image no antepone el basePath a rutas como "/Peli.png"
            loader: 'custom',
            loaderFile: './src/lib/imageLoader.js',
        },
        env: {
            NEXT_PUBLIC_BASE_PATH: basePath,
            NEXT_PUBLIC_PORTFOLIO_URL: process.env.PORTFOLIO_URL ?? 'https://richarenas.com/proyectos/hackathon-rimac/',
        },
    }
    : {
        output: 'standalone',
    };

export default nextConfig;
