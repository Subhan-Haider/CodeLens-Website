import type { NextConfig } from "next";

// Strip polluted or invalid NODE_OPTIONS (e.g., --r=) that break worker threads during next build
if (process.env.NODE_OPTIONS && (process.env.NODE_OPTIONS.includes('--r=') || process.env.NODE_OPTIONS.includes('-r='))) {
    delete process.env.NODE_OPTIONS;
}

const nextConfig: NextConfig = {
    /* config options here */
};

export default nextConfig;
