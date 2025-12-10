/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    "./src/app/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#92400e',      // amber-800 (marron profond)
        secondary: '#b45309',    // amber-700 (marron accent)
        accent: '#d97706',       // amber-600 (marron chaleureux)
        dark: '#1c1917',         // stone-900 (presque noir)
        light: '#fffbeb',        // amber-50 (crème chaud)
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
