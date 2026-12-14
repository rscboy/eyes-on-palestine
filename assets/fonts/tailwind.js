// Keep pages using the Tailwind browser build on the same families as utilities.css.
if (window.tailwind) {
  const config = tailwind.config || {};
  tailwind.config = {
    ...config,
    theme: {
      ...config.theme,
      fontFamily: {
        sans: ['Public Sans', 'sans-serif'],
        serif: ['Literata', 'serif'],
        mono: ['Chivo Mono', 'monospace']
      }
    }
  };
}
