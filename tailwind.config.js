/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        ink:    '#2a2520',   // warm dark
        paper:  '#fdfaf5',   // cream warm white
        muted:  '#6b6157',   // warm gray
        rule:   '#e5dfd5',   // warm border
        sage:   '#587150',   // primary accent: deeper sage (WCAG AA compliant on cream)
        sageLight: '#7a9472', // decorative-only lighter sage
        gold:   '#a17a3f',   // secondary accent: warm gold (AA-compliant)
        hover:  '#3f5238',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans:  ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      fontSize: {
        display: ['clamp(2.75rem, 7vw, 5.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        h1:      ['clamp(2rem, 4.5vw, 3.25rem)', { lineHeight: '1.1' }],
        h2:      ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.2' }],
        h3:      ['1.375rem',  { lineHeight: '1.3' }],
        lead:    ['1.1875rem', { lineHeight: '1.65' }],
        body:    ['1rem',      { lineHeight: '1.75' }],
        small:   ['0.875rem',  { lineHeight: '1.5' }],
        caption: ['0.8125rem', { lineHeight: '1.45', letterSpacing: '0.01em' }],
        eyebrow: ['0.75rem',   { lineHeight: '1',    letterSpacing: '0.18em' }],
      },
      maxWidth: {
        prose: '65ch',
      },
    },
  },
  plugins: [],
};
