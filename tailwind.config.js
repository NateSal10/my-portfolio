const token = (name) => `var(--${name})`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: token('paper'),
        sheet: token('sheet'),
        wash: token('wash'),
        ink: token('ink'),
        muted: token('muted'),
        line: token('line'),
        control: token('control'),
        accent: token('accent'),
        'accent-strong': token('accent-strong'),
        'accent-ink': token('accent-ink'),
        danger: token('danger'),
      },
      fontFamily: {
        sans: ['"Libre Franklin"', 'system-ui', 'sans-serif'],
        display: ['Besley', 'Rockwell', 'Georgia', 'serif'],
        mono: ['"Courier Prime"', '"Courier New"', 'monospace'],
      },
    },
  },
  plugins: [],
}
