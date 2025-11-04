import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-white-default': '#fefbf1',
        'bg-white-strong': '#e8e5dc',
        'bg-black-default': '#1e1e1e',
        'bg-black-strong': '#313130',
        'text-main-default': '#1e1e1e',
        'text-main-secondary': '#5e5e5b',
        'text-main-inverted': '#fefbf1',
        'border-contrast': '#1e1e1e',
        'border-accesible': '#bbb9b2',
        'border-inverted': '#fefbf1',
        'accent-green': '#64e3b4',
        'accent-orange': '#ea5d1a',
      },
      fontFamily: {
        heading: ['Uxum', 'sans-serif'],
        body: ['Suisse Intl', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
