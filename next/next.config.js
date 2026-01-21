/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true, // Enable React Strict Mode
    images: {
        domains: ['fakestoreapi.com', 'cdn.dummyjson.com'], // List all external domains here
    },
};

module.exports = nextConfig;
