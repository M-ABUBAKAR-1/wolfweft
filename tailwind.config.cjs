module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'ww-background': '#FFFFFF',
        'ww-section': '#F7F7F7',
        'ww-text': '#4B4B4B',
        'ww-heading': '#1C1C1C',
        sage: '#A8C0A0',
        coral: '#F5B499',
        indigo: '#3B3A9D',
        champagne: '#E6C89E',
        newborn: '#BFE3D9',
        boys: '#AFC8F0',
        girls: '#F7C8D0',
        mens: '#7D7D7D',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Montserrat', 'ui-sans-serif', 'system-ui'],
        body: ['var(--font-body)', 'Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
};
