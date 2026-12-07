module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      fontFamily: { sans: ['Cairo', 'system-ui', 'sans-serif'] },
      fontSize: {
        xs: ['0.75rem', '1.25rem'],
        sm: ['0.875rem', '1.5rem'],
        base: ['1rem', '1.8rem'],
        lg: ['1.125rem', '1.9rem'],
        xl: ['1.25rem', '2rem'],
        '2xl': ['1.5rem', '2.2rem'],
        '3xl': ['1.875rem', '2.6rem'],
        '4xl': ['2.25rem', '3.1rem'],
        '5xl': ['3rem', '4rem'],
        '6xl': ['3.75rem', '4.6rem']
      },
      colors: {
        brand: { 50:'#fff7ed',100:'#ffedd5',200:'#fed7aa',300:'#fdba74',400:'#fb923c',500:'#f97316',600:'#ea580c',700:'#c2410c',800:'#9a3412',900:'#7c2d12' },
        ink: { 50:'#f6f5f4', 100:'#e7e5e4', 700:'#292524', 800:'#1c1917', 900:'#141110', 950:'#0c0a09' }
      },
      boxShadow: { warm: '0 25px 50px -20px rgba(120,53,15,0.35)' }
    }
  },
  plugins: []
}
