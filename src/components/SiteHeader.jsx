import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { PROFILE } from '../data/profile';
import ThemeToggle from './ThemeToggle';

const toAnchor = (item) => `#${item.toLowerCase()}`;
const navLink = 'inline-flex min-h-[2.75rem] items-center px-3 text-base text-ink underline-offset-4 decoration-accent decoration-2 hover:underline';

export default function SiteHeader({ isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const MenuIcon = menuOpen ? X : Menu;

  return (
    <header className="sticky top-0 z-40 bg-paper">
      <div className="page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="inline-flex min-h-[2.75rem] items-center font-display text-lg font-extrabold text-ink">
          {PROFILE.name}
        </a>
        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden md:flex">
            {NAV_ITEMS.map((item) => (
              <a key={item} href={toAnchor(item)} className={navLink}>{item}</a>
            ))}
          </nav>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          <button
            ref={menuButton}
            type="button"
            className="icon-button md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <MenuIcon size={22} aria-hidden="true" />
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Main, mobile" hidden={!menuOpen} className="border-t border-line md:hidden">
        <ul className="page py-2">
          {NAV_ITEMS.map((item) => (
            <li key={item}>
              <a href={toAnchor(item)} className={`${navLink} w-full`} onClick={() => setMenuOpen(false)}>{item}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
