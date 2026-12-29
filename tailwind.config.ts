import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(var(--bg) / <alpha-value>)',
        panel: 'hsl(var(--panel) / <alpha-value>)',
        line: 'hsl(var(--line) / <alpha-value>)',
        text: 'hsl(var(--text) / <alpha-value>)',
        muted: 'hsl(var(--muted) / <alpha-value>)',
        brand: {
          50: 'hsl(var(--brand-50) / <alpha-value>)',
          100: 'hsl(var(--brand-100) / <alpha-value>)',
          200: 'hsl(var(--brand-200) / <alpha-value>)',
          300: 'hsl(var(--brand-300) / <alpha-value>)',
          400: 'hsl(var(--brand-400) / <alpha-value>)',
          500: 'hsl(var(--brand-500) / <alpha-value>)',
          600: 'hsl(var(--brand-600) / <alpha-value>)',
        },
        warm: 'hsl(var(--warm) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      // bg-white/92 and bg-panel/92 are used across the site but 92 is not in Tailwind's default scale.
      opacity: {
        92: '0.92',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      boxShadow: {
        glow: '0 0 0 1px hsl(var(--line) / 1), 0 18px 60px rgba(7, 19, 22, 0.16)',
        soft: '0 1px 2px rgba(7, 19, 22, 0.04), 0 10px 28px -14px rgba(7, 19, 22, 0.16)',
        lift: '0 2px 4px rgba(7, 19, 22, 0.04), 0 24px 48px -20px rgba(7, 19, 22, 0.26)',
      },
      backgroundImage: {
        'mesh-radial':
          'radial-gradient(circle at 20% 20%, rgba(43, 132, 143, 0.22), transparent 30%), radial-gradient(circle at 80% 15%, rgba(219, 140, 92, 0.16), transparent 24%), radial-gradient(circle at 50% 80%, rgba(16, 106, 117, 0.12), transparent 34%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translate3d(0, 16px, 0)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        // "backwards" (not "both") so hover transforms still work once the entrance has finished.
        rise: 'rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) backwards',
        float: 'float 8s ease-in-out infinite',
        shimmer: 'shimmer 1.5s ease-in-out infinite',
        marquee: 'marquee 36s linear infinite',
        'gradient-shift': 'gradientShift 12s ease-in-out infinite',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
} satisfies Config;
