/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Same breakpoints the original Bootstrap layout used, so responsive
    // behaviour (sidebars hiding below 992px, etc.) stays identical.
    screens: {
      sm: '576px',
      md: '768px',
      lg: '992px',
      xl: '1200px',
      '2xl': '1400px',
    },
    extend: {
      colors: {
        // Sampled from the Vastco logo.
        brand: {
          50: '#eff7f4',
          100: '#d6ebe4',
          200: '#addbcb',
          300: '#7dbfa9',
          400: '#4a9b83',
          500: '#25765f',
          600: '#0f5c4a',
          700: '#064334',
          800: '#05382c',
          900: '#042c23',
          950: '#021c16',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb9a2e',
          500: '#f87f00',
          600: '#d96a00',
          700: '#b45309',
        },
      },
      fontFamily: {
        sans: [
          'Roboto',
          '"Noto Sans TC"',
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          '"PingFang TC"',
          '"Microsoft JhengHei"',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 1px 2px rgb(4 44 35 / 0.04), 0 8px 24px -8px rgb(4 44 35 / 0.10)',
        lift: '0 2px 4px rgb(4 44 35 / 0.04), 0 20px 40px -12px rgb(4 44 35 / 0.22)',
        float: '0 10px 30px -6px rgb(4 44 35 / 0.35)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'ping-soft': {
          '0%': { transform: 'scale(1)', opacity: '0.45' },
          '100%': { transform: 'scale(1.7)', opacity: '0' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.06)' },
        },
      },
      animation: {
        marquee: 'marquee 22s linear infinite',
        float: 'float 3.2s ease-in-out infinite',
        'ping-soft': 'ping-soft 2.4s cubic-bezier(0, 0, 0.2, 1) infinite',
        'fade-in': 'fade-in 0.5s ease-out',
        kenburns: 'kenburns 6s ease-out forwards',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
