export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#065F46', leaf: '#10B981',
        harvest: '#D97706', gold: '#F59E0B',
        surface: '#F8FAFC', ink: '#0F172A',
      },
      fontFamily: { sans: ['"Plus Jakarta Sans"', '"Noto Sans Tamil"', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 8px 30px rgba(6,95,70,0.08)', lift: '0 18px 40px rgba(6,95,70,0.18)' },
    },
  },
  plugins: [],
};
