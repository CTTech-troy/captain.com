import React from 'react';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="portfolio-shell portfolio-footer-inner">
        <a className="portfolio-brand" href="/#top"><span>AK</span><b>ABDULSALAM KOREDE</b></a>
        <p>Software engineering · Backend systems · Application security</p>
        <div className="portfolio-footer-links">
          <a href="https://github.com/CTTech-troy" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href="https://www.linkedin.com/in/abdulsalamkorede" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href="mailto:support@ctrotech.com" aria-label="Email"><ArrowUpRight size={17} /></a>
        </div>
        <small>© {new Date().getFullYear()} Abdulsalam Korede. Built with care.</small>
      </div>
    </footer>
  );
}
