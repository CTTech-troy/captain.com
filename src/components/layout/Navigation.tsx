import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  ['Work', '/#work'],
  ['Capabilities', '/#capabilities'],
  ['Experience', '/#experience'],
  ['Stack', '/#stack'],
  ['About', '/#about']
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="portfolio-nav">
      <nav className="portfolio-shell portfolio-nav-inner" aria-label="Main navigation">
        <a className="portfolio-brand" href="/#top" aria-label="Abdulsalam Korede home"><span>AK</span><b>ABDULSALAM KOREDE</b></a>
        <div className="portfolio-nav-links">
          {links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
        </div>
        <a className="portfolio-nav-cta" href="/#contact">Let's talk <ArrowUpRight size={15} /></a>
        <button className="portfolio-menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div className="portfolio-mobile-menu">{links.map(([label, href]) => <a href={href} key={label} onClick={() => setOpen(false)}>{label}</a>)}<a href="/#contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={15} /></a></div>}
    </header>
  );
}
