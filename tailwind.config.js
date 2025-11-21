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
      'xl': '1920px'
    }
  },
  plugins: [],
}

