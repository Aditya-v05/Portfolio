/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#ffffff',
        accent: {
          DEFAULT: '#39ff14',
          muted: 'rgba(57, 255, 20, 0.6)',
        },
        border: {
          DEFAULT: '#333333',
          dark: '#000000',
        },
      },
      fontFamily: {
        display: ['var(--font-oswald)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      boxShadow: {
        'hard-sm': '4px 4px 0px #39ff14',
        'hard-lg': '6px 6px 0px #39ff14',
        'hard-xl': '8px 8px 0px #39ff14',
        'hard-sm-white': '4px 4px 0px #ffffff',
        'hard-lg-white': '6px 6px 0px #ffffff',
      },
      borderRadius: {
        none: '0px',
      },
      borderWidth: {
        3: '3px',
        4: '4px',
      },
      animation: {
        'terminal-blink': 'blink 1s step-end infinite',
        'glitch': 'glitch 0.3s cubic-bezier(.25, .46, .45, .94) both infinite',
        'scan-line': 'scan 8s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        glitch: {
          '0%': {
            transform: 'translate(0)',
          },
          '20%': {
            transform: 'translate(-2px, 2px)',
          },
          '40%': {
            transform: 'translate(-2px, -2px)',
          },
          '60%': {
            transform: 'translate(2px, 2px)',
          },
          '80%': {
            transform: 'translate(2px, -2px)',
          },
          '100%': {
            transform: 'translate(0)',
          },
        },
        scan: {
          '0%': {
            transform: 'translateY(-100%)',
          },
          '100%': {
            transform: 'translateY(100vh)',
          },
        },
      },
      spacing: {
        128: '32rem',
        144: '36rem',
      },
    },
  },
  plugins: [],
}
