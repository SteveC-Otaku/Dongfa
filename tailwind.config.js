/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/react-app/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 品牌主色（工业红色系）
        'red-primary': '#B11226',
        'red-dark': '#8C0D1C',
        'red-light': '#E5484D',
        // 中性色（工业灰/金属感）
        'gray-900': '#1C1C1C',
        'gray-700': '#3A3A3A',
        'gray-500': '#7A7A7A',
        'gray-300': '#D1D1D1',
        'gray-100': '#F5F5F5',
        // 功能色
        'success': '#2E7D32',
        'warning': '#ED6C02',
        'error': '#D32F2F',
      },
      fontFamily: {
        sans: ['Inter', 'Source Han Sans SC', 'HarmonyOS Sans SC', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'h1': ['40px', { lineHeight: '1.25', fontWeight: '600' }],
        'h2': ['30px', { lineHeight: '1.30', fontWeight: '600' }],
        'h3': ['24px', { lineHeight: '1.35', fontWeight: '500' }],
        'h4': ['20px', { lineHeight: '1.40', fontWeight: '500' }],
        'body-lg': ['16px', { lineHeight: '1.60', fontWeight: '400' }],
        'body': ['15px', { lineHeight: '1.60', fontWeight: '400' }],
        'caption': ['13px', { lineHeight: '1.50', fontWeight: '400' }],
        'table-header': ['14px', { fontWeight: '500' }],
        'table-cell': ['14px', { fontWeight: '400' }],
      },
      spacing: {
        '18': '4.5rem', // 72px
        '22': '5.5rem', // 88px
      },
      borderRadius: {
        '4': '4px',
      },
    },
  },
  plugins: [],
};
