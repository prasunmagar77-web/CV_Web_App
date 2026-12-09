const devOrigins = [
  '127.0.0.1',
  'localhost',
  '**.localhost',
  '**.run.app',
  '**.googleusercontent.com',
  '**.proxy.googlers.com',
  'aistudio.google.com',
  '**.aistudio.google.com',
];

if (process.env.APP_URL) {
  try {
    const appHost = new URL(process.env.APP_URL).hostname;
    if (appHost && !devOrigins.includes(appHost)) {
      devOrigins.push(appHost);
    }
  } catch {
    // Ignore invalid APP_URL placeholder
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: devOrigins,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
