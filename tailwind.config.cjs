module.exports = {
  content: ['./index.html', './collab.html', './assets/site-shell.js', './assets/story-generator.js'],
  theme: {
    fontFamily: {
      sans: ['Public Sans', 'sans-serif'],
      serif: ['Literata', 'serif'],
      mono: ['Chivo Mono', 'monospace']
    }
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography'), require('@tailwindcss/aspect-ratio')]
};
