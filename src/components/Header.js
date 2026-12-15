import React, { useState, useEffect, useRef } from 'react';
import { profile } from '../data/profile';
import { DownloadIcon, MoonIcon, SunIcon } from './Icons';

const navItems = [
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'Skills', id: 'skills' },
  { name: 'Contact', id: 'contact' },
];

const useTheme = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch (e) {
      // Storage can be unavailable (private mode); the switch still works for this visit.
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next ? '#070b16' : '#f8fafc');
    setDark(next);
  };

  return [dark, toggle];
};

const ThemeToggle = ({ dark, onToggle }) => (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light theme' : 'Dark theme'}
      className="flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-ink/5 hover:text-ink"
    >
      {dark ? <SunIcon className="h-[18px] w-[18px]" /> : <MoonIcon className="h-[18px] w-[18px]" />}
    </button>
);

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [pill, setPill] = useState({ x: 0, w: 0, visible: false });
  const [dark, toggleTheme] = useTheme();
  const linksRef = useRef(null);

  // Track scroll position and which section is on screen.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
      let current = '';
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Slide the highlight behind the active link.
  useEffect(() => {
    const update = () => {
      const el =
        activeSection && linksRef.current
          ? linksRef.current.querySelector(`[data-id="${activeSection}"]`)
          : null;
      if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth, visible: true });
      else setPill((p) => ({ ...p, visible: false }));
    };
    update();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [activeSection]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  const raised = isScrolled || isMenuOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-500 ease-smooth ${
          raised
            ? 'bg-surface/75 shadow-soft ring-1 ring-line backdrop-blur-xl dark:shadow-none'
            : 'bg-transparent ring-1 ring-transparent'
        }`}
      >
        <nav className="flex h-14 items-center justify-between gap-4 px-4 sm:px-5" aria-label="Main">
          <a href="#top" className="group flex items-center gap-2.5" aria-label={`${profile.name}, back to top`}>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-ink font-mono text-xs font-medium text-page transition-transform duration-300 ease-smooth group-hover:scale-105">
              {profile.initials}
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-ink">{profile.name}</span>
          </a>

          <div className="hidden items-center gap-2 md:flex">
            <div ref={linksRef} className="relative flex items-center">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 rounded-full bg-ink/[0.07] transition-all duration-500 ease-smooth"
                style={{ transform: `translateX(${pill.x}px)`, width: pill.w, opacity: pill.visible ? 1 : 0 }}
              />
              {navItems.map((item, i) => (
                <a
                  key={item.id}
                  data-id={item.id}
                  href={`#${item.id}`}
                  aria-current={activeSection === item.id ? 'true' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                    activeSection === item.id ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span className="mr-1 hidden font-mono text-xs text-accent lg:inline">0{i + 1}.</span>
                  {item.name}
                </a>
              ))}
            </div>
            <ThemeToggle dark={dark} onToggle={toggleTheme} />
            <a href={profile.resume} download className="btn-primary !px-4 !py-2">
              <DownloadIcon />
              CV
            </a>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle dark={dark} onToggle={toggleTheme} />
            <button
              type="button"
              className="-mr-1 flex h-10 w-10 items-center justify-center rounded-full text-ink-2 transition-colors duration-300 hover:bg-ink/5"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  className="origin-center transition-transform duration-300 ease-smooth"
                  style={{ transform: isMenuOpen ? 'rotate(45deg) translateY(5px)' : 'none' }}
                  d="M4 7h16"
                />
                <path className="transition-opacity duration-200" style={{ opacity: isMenuOpen ? 0 : 1 }} d="M4 12h16" />
                <path
                  className="origin-center transition-transform duration-300 ease-smooth"
                  style={{ transform: isMenuOpen ? 'rotate(-45deg) translateY(-5px)' : 'none' }}
                  d="M4 17h16"
                />
              </svg>
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          className={`grid transition-all duration-500 ease-smooth md:hidden ${
            isMenuOpen ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex flex-col px-3 pb-4">
              {navItems.map((item, i) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium text-ink-2 transition-colors duration-300 hover:bg-ink/5 hover:text-ink"
                >
                  <span className="mr-2 font-mono text-sm text-accent">0{i + 1}.</span>
                  {item.name}
                </a>
              ))}
              <a href={profile.resume} download className="btn-primary mt-2">
                <DownloadIcon />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
