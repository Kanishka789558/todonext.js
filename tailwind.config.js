
// module.exports = {
//   content: [
//     "./app/**/*.{js,ts,jsx,tsx}",       // App Router
//     "./pages/**/*.{js,ts,jsx,tsx}",     // Pages Router (if used)
//     "./components/**/*.{js,ts,jsx,tsx}" // Shared components
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

 /** @type {import('tailwindcss').Config} */
module.exports = {
  // content: [
  //   "./src/**/*.{js,ts,jsx,tsx}",
  //   "./pages/**/*.{js,ts,jsx,tsx}",     // Pages Router (if used)
  //   "./components/**/*.{js,ts,jsx,tsx}" // Shared components
  // ],
      content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
      ],
  theme: {
    extend: {},
  },
  plugins: [],
}