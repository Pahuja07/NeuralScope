const allowedDevOrigins = [
  'localhost',
  '127.0.0.1',
  '*.run.app',
  '*.asia-east1.run.app',
];

if (process.env.NG_ALLOWED_HOSTS) {
  for (const host of process.env.NG_ALLOWED_HOSTS.split(',')) {
    const trimmed = host.trim();
    if (trimmed && !allowedDevOrigins.includes(trimmed)) {
      allowedDevOrigins.push(trimmed);
    }
  }
}

if (process.env.APP_URL) {
  try {
    const host = new URL(process.env.APP_URL).host;
    if (host && !allowedDevOrigins.includes(host)) {
      allowedDevOrigins.push(host);
    }
  } catch {
    // ignore invalid APP_URL
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  allowedDevOrigins,
};

export default nextConfig;
