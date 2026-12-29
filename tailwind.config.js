const token = (name) => `rgb(var(--tw-${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    '../Synolic.Core/lib/10-clients/web-app/src/components/blueprints/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: { sans: ['var(--font-sans)'], mono: ['var(--font-mono)'] },
      colors: {
        brand: {
          primary: token('accent'),
          accentFg: token('accent-fg'),
          softAccent: 'var(--accent-soft)',
          bg: token('bg-primary'),
          background: token('bg-primary'),
          secondary: token('bg-secondary'),
          surface: token('bg-surface'),
          elevated: token('bg-elevated'),
          text: token('text-primary'),
          muted: token('text-muted'),
          border: token('border'),
          borderStrong: token('border-strong'),
        },
        status: {
          ok: token('status-ok'),
          warn: token('status-warn'),
          err: token('status-error'),
          error: token('status-error'),
          info: token('status-info'),
        },
      },
    },
  },
  plugins: [],
}
