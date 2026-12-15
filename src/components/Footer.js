import React from 'react';
import { profile } from '../data/profile';
import { GitHubIcon, MailIcon } from './Icons';

const linkClass = 'transition-colors duration-300 hover:text-ink';

const Footer = () => (
  <footer className="border-t border-line py-10">
    <div className="container-custom flex flex-col items-center justify-between gap-4 text-sm text-subtle sm:flex-row">
      <div className="text-center sm:text-left">
        <p>
          © {new Date().getFullYear()} {profile.name}. {profile.role}, {profile.location}.
        </p>
        <p className="mt-1 font-mono text-xs">Built with React &amp; Tailwind CSS</p>
      </div>
      <div className="flex items-center gap-5">
        <a href={profile.resume} download className={`font-mono text-xs ${linkClass}`}>
          cv.pdf
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label="GitHub">
          <GitHubIcon className="h-5 w-5" />
        </a>
        <a href={`mailto:${profile.email}`} className={linkClass} aria-label="Email">
          <MailIcon className="h-5 w-5" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
