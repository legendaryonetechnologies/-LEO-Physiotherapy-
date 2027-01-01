/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        oat: {
          50: '#FAF7F2',
          100: '#F3EDE3',
          200: '#E6DCCB',
          300: '#D4C4AC',
          400: '#BBA689',
        },
        warmblue: {
          50: '#F1F6F8',
          100: '#E3EDF2',
          200: '#C4D9E3',
          500: '#4B7894',
          600: '#3A627C',
          700: '#2D4F66',
          800: '#213B4D',
          900: '#172A37',
        },
        terra: {
          50: '#FBF3EF',
          100: '#F5E4DC',
          200: '#EBC6B6',
          400: '#CF7E62',
          500: '#B86245',
          600: '#9E4E34',
          700: '#813F29',
        },
        ink: {
          primary: '#1E2D38',
          body: '#3C4852',
          muted: '#5D6973',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(23, 42, 55, 0.08)',
        card: '0 4px 20px -6px rgba(23, 42, 55, 0.07)',
        elevated: '0 18px 45px -15px rgba(23, 42, 55, 0.14)',
      },
    },
  },
  plugins: [],
};
