import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ isDark, onToggle }) {
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  const Icon = isDark ? Sun : Moon;
  return (
    <button type="button" className="icon-button" onClick={onToggle} aria-label={label} title={label}>
      <Icon size={20} aria-hidden="true" />
    </button>
  );
}
