/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    // only those var are exsit and the other not 
    fontFamily: {
      sans: "Roboto Mono,monospace",
    },
    // keep the same var you have and extend it (يعنى بيضيف عليها )
    extend: {
      height: {
        screen:"100dvh"
      }
    },
  },
  plugins: [],
};

