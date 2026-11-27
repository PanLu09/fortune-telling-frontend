/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      fontFamily: {
        douyin: ['Douyin Sans', 'sans-serif'],
        quan: ['Fontquan XinYilogoTi', 'sans-serif'],
        pingfang: ['PingFang SC', 'sans-serif'],
      },
    },
    screens: {
      'lg': '1024px',
      // 'xl': '1435px',
      'xl-and-tall': { 'raw': '(min-width: 1435px) and (min-height: 945px)' },
    }
  },
  plugins: [],
}

