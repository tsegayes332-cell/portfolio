import React, { useState, useEffect } from 'react';
import { profile } from '../data/profile';
import { DownloadIcon } from './Icons';

const navItems = [
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'Skills', id: 'skills' },
  { name: 'Contact', id: 'contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
      let current = '';
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        isScrolled || isMenuOpen
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200'
          : 'bg-white/0 border-b border-transparent'
      }`}
    >
      <nav className="container-custom flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${profile.name}, back to top`}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold tracking-wide text-white">
            {profile.initials}
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-slate-900">{profile.name}</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? 'true' : undefined}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                activeSection === item.id ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {item.name}
            </a>
          ))}
          <a href={profile.resume} download className="btn-secondary ml-3 !px-3.5 !py-2">
            <DownloadIcon />
            CV
          </a>
        </div>

        <button
          type="button"
          className="md:hidden -mr-2 flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
            {isMenuOpen ? <path d="M6 18 18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {isMenuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-slate-200 bg-white">
          <div className="container-custom flex flex-col py-3">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-md px-2 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                {item.name}
              </a>
            ))}
            <a href={profile.resume} download className="btn-primary mt-3 mb-2">
              <DownloadIcon />
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
