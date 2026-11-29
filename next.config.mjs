/** @type {import('next').NextConfig} */
const nextConfig = {
    // The Knowledge Hub was renamed to Publications; keep old links working.
    async redirects() {
        return [
            { source: "/knowledge-hub", destination: "/publications", permanent: true },
            { source: "/knowledge-hub/:slug", destination: "/publications/:slug", permanent: true },
        ];
    },
};

export default nextConfig;
