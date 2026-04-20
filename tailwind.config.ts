import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        apple: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
        arabic: [
          '"SF Arabic"',
          '"IBM Plex Sans Arabic"',
          'Cairo',
          '"Segoe UI"',
          'sans-serif',
        ],
      },
      colors: {
        'apple-light': '#FBFBFD',
        'apple-dark': '#000000',
        'apple-text': '#1D1D1F',
        'apple-text-dark': '#F5F5F7',
        'apple-muted': '#6E6E73',
        'apple-muted-dark': '#86868B',
        'apple-surface': '#F5F5F7',
        'apple-surface-dark': '#1D1D1F',
        'apple-blue': '#0066CC',
        'apple-blue-dark': '#2997FF',
        'apple-separator': '#D2D2D7',
        'apple-separator-dark': '#424245',
      },
      borderRadius: {
        card: '22px',
        button: '980px',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
}

export default config
