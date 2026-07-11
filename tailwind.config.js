/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.tsx',
    './src/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        sans: ['NunitoSans-Regular'],
        medium: ['NunitoSans-Medium'],
        semibold: ['NunitoSans-SemiBold'],
        bold: ['NunitoSans-Bold'],
      },
      colors: {
        nook: {
          ink: '#121212',
          primary: '#1E1E1E',
          muted: '#A6A6A6',
          border: '#E8E8E8',
          tab: '#FAFAFA',
          tint: '#FAF9FD',
          surface: '#FFFFFF',
          danger: '#EF5A56',
          star: '#F5C518',
        },
      },
    },
  },
  plugins: [
    ({ addUtilities }) => {
      addUtilities({
        '.font-normal': { fontFamily: 'NunitoSans-Regular', fontWeight: '400' },
        '.font-medium': { fontFamily: 'NunitoSans-Medium', fontWeight: '500' },
        '.font-semibold': { fontFamily: 'NunitoSans-SemiBold', fontWeight: '600' },
        '.font-bold': { fontFamily: 'NunitoSans-Bold', fontWeight: '700' },
      });
    },
  ],
};
