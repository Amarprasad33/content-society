/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        // `domains` is deprecated; remotePatterns also pins the protocol.
        remotePatterns: [
            { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
            { protocol: 'https', hostname: 'res.cloudinary.com' },
        ],
    },
};

export default nextConfig;
