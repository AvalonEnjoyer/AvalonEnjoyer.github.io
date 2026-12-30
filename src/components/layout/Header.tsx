import { useEffect, useState } from 'react';
import { Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../../data/profile';
import { useTheme } from '../../hooks/useTheme';
import { ExternalLink } from '../ui/ExternalLink';
const sections = ['Home', 'About', 'Projects', 'Experience', 'Skills', 'Contact'];
export function Header() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    };
    if (open) document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="wordmark" href={import.meta.env.BASE_URL} aria-label="Aakash Pathak home">
          ap<span>.</span>
        </a>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={open ? 'navigation is-open' : 'navigation'}
        >
          {sections.map((section) => (
            <a
              key={section}
              href={`${import.meta.env.BASE_URL}#${section.toLowerCase()}`}
              onClick={() => setOpen(false)}
            >
              {section}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ExternalLink href={profile.github} aria-label="GitHub" className="icon-button">
            <Github size={18} />
          </ExternalLink>
          <ExternalLink href={profile.linkedin} aria-label="LinkedIn" className="icon-button">
            <Linkedin size={18} />
          </ExternalLink>
          <span className="header-divider" />
          <button
            className="icon-button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            id="menu-toggle"
            className="icon-button menu-toggle"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
