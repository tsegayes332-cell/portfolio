import React from 'react';
import { profile } from '../data/profile';
import { GitHubIcon, MailIcon } from './Icons';

const Footer = () => (
  <footer className="border-t border-slate-200 py-10">
    <div className="container-custom flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
      <p>
        © {new Date().getFullYear()} {profile.name}. {profile.role}, {profile.location}.
      </p>
      <div className="flex items-center gap-5">
        <a href={profile.resume} download className="hover:text-slate-900">
          CV
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-slate-900"
          aria-label="GitHub"
        >
          <GitHubIcon className="h-5 w-5" />
        </a>
        <a href={`mailto:${profile.email}`} className="hover:text-slate-900" aria-label="Email">
          <MailIcon className="h-5 w-5" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
