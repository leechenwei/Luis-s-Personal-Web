/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["gsap", "lenis"],
  // The Ask AI route reads the notes at runtime, so ship them with the function.
  outputFileTracingIncludes: { "/api/ask": ["./content/notes/**/*"] },
};

export default nextConfig;
