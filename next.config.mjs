/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ['otplib', '@scure/base'],
    reactStrictMode: true,
};

export default nextConfig;
