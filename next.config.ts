import type { NextConfig } from 'next'

// Content-Security-Policy. Skrypty inline zostają dozwolone, bo Next.js wstrzykuje
// je przy statycznym renderowaniu (nonce wymagałby renderowania dynamicznego).
// Reszta jest zamknięta: tylko własna domena, zero ramek, zero wtyczek.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ')

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    globalNotFound: true,
  },
  async headers() {
    const security = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
    ]
    // W trybie deweloperskim React potrzebuje eval, więc CSP włączam tylko w buildzie produkcyjnym.
    if (process.env.NODE_ENV === 'production') security.push({ key: 'Content-Security-Policy', value: csp })
    return [{ source: '/:path*', headers: security }]
  },
}

export default nextConfig
