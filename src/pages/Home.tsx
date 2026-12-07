import React from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, ShieldCheck, Code2, Database, Workflow, LockKeyhole, Server, Smartphone, ExternalLink, Terminal, Layers3 } from 'lucide-react';
import { Seo } from '../components/layout/Seo';
import '../portfolio.css';

const projects = [
  {
    number: '01',
    name: 'ASAP Logistics',
    type: 'LOGISTICS · PAYMENTS · BACKEND',
    summary: 'Backend services for logistics operations, wallet funding and payment workflows.',
    contribution: 'Built backend flows for wallet funding, OPay payment initiation, webhook processing, transaction status updates and real-time events.',
    stack: ['Node.js', 'Firebase', 'OPay', 'WebSockets', 'Webhooks'],
    accent: 'mint',
    href: 'https://github.com/CTTech-troy',
    linkLabel: 'Explore GitHub'
  },
  {
    number: '02',
    name: 'Xstream Videos',
    type: 'PAYMENT INFRASTRUCTURE · .NET',
    summary: 'A multi-provider payment backend designed to keep checkout workflows dependable.',
    contribution: 'Worked on ASP.NET Core payment services integrating Flutterwave, Paystack, Monnify and Stripe, with retry handling, provider fallback and health checks.',
    stack: ['C#', 'ASP.NET Core', 'Flutterwave', 'Paystack', 'Monnify', 'Stripe'],
    accent: 'violet',
    href: 'mailto:support@ctrotech.com?subject=Xstream%20Videos%20backend%20case%20study',
    linkLabel: 'Request private case study'
  },
  {
    number: '03',
    name: 'Propitix Wealth Platform',
    type: 'FINTECH · FINANCIAL PLATFORM',
    summary: 'A financial platform built around secure access and structured financial data.',
    contribution: 'Contributed to platform development using Supabase and PostgreSQL, secure authentication and production deployment.',
    stack: ['Supabase', 'PostgreSQL', 'Authentication', 'Production deployment'],
    accent: 'amber',
    href: 'https://github.com/CTTech-troy',
    linkLabel: 'View GitHub profile'
  },
  {
    number: '04',
    name: 'AnchorNews',
    type: 'PUBLISHING · CONTENT SYSTEMS',
    summary: 'A live news platform with an emphasis on content operations and discoverability.',
    contribution: 'Worked on platform development, content workflows, RSS automation and SEO foundations.',
    stack: ['Web engineering', 'RSS', 'Automation', 'Technical SEO'],
    accent: 'blue',
    href: 'https://www.anchornews.click/',
    linkLabel: 'Visit live platform'
  }
];

const experience = [
  { role: 'Software Engineering', org: 'Darey.io', detail: 'EdTech platform work, building and supporting digital learning experiences.', tags: 'EDTECH · WEB ENGINEERING' },
  { role: 'Backend Engineering', org: 'Xstream Videos', detail: 'Payment infrastructure and integrations across multiple payment providers.', tags: 'ASP.NET CORE · PAYMENTS' },
  { role: 'Backend Engineering', org: 'ASAP Logistics', detail: 'Wallet funding, payment webhooks, transaction updates and real-time backend workflows.', tags: 'NODE.JS · FIREBASE' },
  { role: 'Platform Engineering', org: 'Propitix', detail: 'Financial platform development, PostgreSQL data and secure authentication.', tags: 'SUPABASE · POSTGRESQL' },
  { role: 'Full-Stack Engineering', org: 'AnchorNews', detail: 'Live publishing platform, RSS automation and search visibility.', tags: 'CONTENT SYSTEMS · SEO' }
];

const skillGroups = [
  { title: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'React Native', 'Tailwind CSS'] },
  { title: 'Backend', items: ['Node.js', 'C# / .NET', 'ASP.NET Core', 'REST APIs', 'Python'] },
  { title: 'Data & Infrastructure', items: ['PostgreSQL', 'Firebase', 'Supabase', 'Docker', 'AWS', 'CI/CD'] },
  { title: 'Security & Integrations', items: ['Application Security', 'API Security', 'Authentication', 'RBAC', 'Payment Gateways', 'Webhooks'] }
];

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return <div className="portfolio-section-label"><span>{index}</span><span>{children}</span></div>;
}

export function Home() {
  return (
    <>
      <Seo path="/" />
      <section className="portfolio-hero" id="top">
        <div className="portfolio-shell portfolio-hero-grid">
          <div className="portfolio-hero-copy">
            <div className="portfolio-status"><span className="portfolio-status-dot" /> AVAILABLE FOR SELECT PROJECTS AND REMOTE ROLES</div>
            <p className="portfolio-kicker">SOFTWARE ENGINEER · BACKEND & FULL-STACK</p>
            <h1>Building software<br /><span>that works</span> in the real world.</h1>
            <p className="portfolio-lede">I'm Abdulsalam Korede. I engineer reliable web platforms, fintech backends, payment systems and secure APIs, from architecture through production.</p>
            <div className="portfolio-actions">
              <a className="portfolio-button portfolio-button-primary" href="mailto:support@ctrotech.com?subject=Software%20engineering%20inquiry">Start a conversation <ArrowUpRight size={17} /></a>
              <a className="portfolio-button portfolio-button-secondary" href="#work">Explore selected work <ArrowDown size={16} /></a>
            </div>
            <div className="portfolio-proofline">
              <span><b>5+</b> years engineering experience</span>
              <i />
              <span>Fintech · SaaS · Platforms</span>
            </div>
          </div>
          <div className="portfolio-console" aria-label="Engineering focus">
            <div className="portfolio-console-top"><div className="portfolio-window-dots"><i /><i /><i /></div><span>korede / engineering-focus</span><span className="portfolio-console-live">● LIVE</span></div>
            <div className="portfolio-console-body">
              <p className="portfolio-code-muted">01 <span>const</span> engineer = {'{'}</p>
              <p className="portfolio-code-line"><span className="portfolio-code-key">focus</span>: <span className="portfolio-code-string">'Reliable systems'</span>,</p>
              <p className="portfolio-code-line"><span className="portfolio-code-key">speciality</span>: [</p>
              <p className="portfolio-code-line portfolio-code-indent"><span className="portfolio-code-string">'Backend architecture'</span>,</p>
              <p className="portfolio-code-line portfolio-code-indent"><span className="portfolio-code-string">'Payment infrastructure'</span>,</p>
              <p className="portfolio-code-line portfolio-code-indent"><span className="portfolio-code-string">'Application security'</span></p>
              <p className="portfolio-code-line">],</p>
              <p className="portfolio-code-line"><span className="portfolio-code-key">approach</span>: <span className="portfolio-code-string">'Build · Test · Secure · Ship'</span></p>
              <p className="portfolio-code-muted">{'}'};</p>
              <div className="portfolio-console-divider" />
              <div className="portfolio-console-metrics">
                <div><span>ENGINEERING</span><b>End-to-end</b></div>
                <div><span>PRIORITY</span><b>Production-ready</b></div>
                <div><span>MINDSET</span><b>Security-first</b></div>
              </div>
            </div>
            <div className="portfolio-console-foot"><span><Terminal size={14} /> SYSTEMS THINKING</span><span>NG · WORKING GLOBALLY</span></div>
          </div>
        </div>
        <div className="portfolio-shell portfolio-marquee"><span>WHAT I BUILD</span><b>BACKEND SYSTEMS</b><i /> <b>FINTECH</b><i /> <b>FULL-STACK PRODUCTS</b><i /> <b>APPLICATION SECURITY</b><i /> <b>PAYMENT INFRASTRUCTURE</b></div>
      </section>

      <section className="portfolio-section portfolio-work" id="work">
        <div className="portfolio-shell">
          <SectionLabel index="01 / SELECTED WORK">PROJECTS & ENGINEERING EXPERIENCE</SectionLabel>
          <div className="portfolio-section-heading"><h2>Work shaped by<br /><span>real problems.</span></h2><p>A selection of platforms and systems I've contributed to. Each project reflects practical engineering across backend services, integrations, product workflows and production delivery.</p></div>
          <div className="portfolio-project-grid">
            {projects.map((project) => (
              <article className={'portfolio-project-card accent-' + project.accent} key={project.number}>
                <div className="portfolio-project-visual">
                  <div className="portfolio-project-visual-top"><span>CASE FILE / {project.number}</span><span>ENGINEERING</span></div>
                  <div className="portfolio-project-visual-mark">{project.number}</div>
                  <div className="portfolio-project-orbit orbit-one" /><div className="portfolio-project-orbit orbit-two" />
                  <div className="portfolio-project-chip"><Layers3 size={15} /> SYSTEM / PRODUCT</div>
                </div>
                <div className="portfolio-project-content">
                  <p className="portfolio-eyebrow">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p className="portfolio-project-summary">{project.summary}</p>
                  <p className="portfolio-project-contribution">{project.contribution}</p>
                  <div className="portfolio-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <a className="portfolio-text-link" href={project.href} target={project.href.startsWith('http') ? '_blank' : undefined} rel={project.href.startsWith('http') ? 'noreferrer' : undefined}>{project.linkLabel} <ArrowUpRight size={16} /></a>
                </div>
              </article>
            ))}
          </div>
          <div className="portfolio-private-note"><LockKeyhole size={16} /><p>Some client repositories and implementation details are private. I share additional technical context during interviews or with client approval.</p></div>
        </div>
      </section>

      <section className="portfolio-section portfolio-capabilities" id="capabilities">
        <div className="portfolio-shell">
          <SectionLabel index="02 / CAPABILITIES">HOW I HELP TEAMS SHIP</SectionLabel>
          <div className="portfolio-section-heading"><h2>From the first<br /><span>API to production.</span></h2><p>I work across the full delivery cycle, with a strong focus on backend quality, system reliability and secure product foundations.</p></div>
          <div className="portfolio-capability-grid">
            <article><div className="portfolio-icon"><Code2 /></div><span>01</span><h3>Full-Stack Development</h3><p>Web and mobile applications, internal tools, admin dashboards and product features built around clear business needs.</p><small>REACT · TYPESCRIPT · REACT NATIVE</small></article>
            <article><div className="portfolio-icon"><Server /></div><span>02</span><h3>Backend & API Engineering</h3><p>REST APIs, service architecture, data models, authentication, payment flows and integrations built for maintainability.</p><small>NODE.JS · C# / .NET · POSTGRESQL</small></article>
            <article><div className="portfolio-icon"><ShieldCheck /></div><span>03</span><h3>Application Security</h3><p>Security reviews and implementation hardening across authentication, authorization, API exposure and application workflows.</p><small>APPSEC · API SECURITY · RBAC</small></article>
            <article><div className="portfolio-icon"><Workflow /></div><span>04</span><h3>Payments & Integrations</h3><p>Payment gateway integrations, webhook handling, transaction state, provider fallbacks and operational visibility.</p><small>PAYMENTS · WEBHOOKS · AUTOMATION</small></article>
          </div>
        </div>
      </section>

      <section className="portfolio-section portfolio-experience" id="experience">
        <div className="portfolio-shell">
          <SectionLabel index="03 / EXPERIENCE">SELECTED PROFESSIONAL EXPERIENCE</SectionLabel>
          <div className="portfolio-section-heading"><h2>Engineering across<br /><span>different domains.</span></h2><p>Experience spanning education technology, logistics, financial platforms, media and digital publishing.</p></div>
          <div className="portfolio-timeline">
            {experience.map((item, i) => <article className="portfolio-timeline-item" key={item.org}><div className="portfolio-timeline-index">0{i + 1}</div><div><p className="portfolio-eyebrow">{item.tags}</p><h3>{item.org}</h3><p className="portfolio-role">{item.role}</p></div><p className="portfolio-timeline-detail">{item.detail}</p><ArrowUpRight className="portfolio-timeline-arrow" size={18} /></article>)}
          </div>
        </div>
      </section>

      <section className="portfolio-section portfolio-stack" id="stack">
        <div className="portfolio-shell">
          <SectionLabel index="04 / TOOLKIT">TECHNOLOGIES & PRACTICE</SectionLabel>
          <div className="portfolio-section-heading"><h2>The tools behind<br /><span>the work.</span></h2><p>I choose technology based on the product, the constraints and the team. These are the tools I work with across delivery.</p></div>
          <div className="portfolio-skill-grid">
            {skillGroups.map((group) => <article key={group.title}><h3>{group.title}</h3><div className="portfolio-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}
          </div>
          <div className="portfolio-stack-foot"><Database size={17} /><span>DATA & SYSTEM DESIGN</span><i /> <Smartphone size={17} /><span>WEB & MOBILE</span><i /> <LockKeyhole size={17} /><span>SECURITY BY DESIGN</span></div>
        </div>
      </section>

      <section className="portfolio-section portfolio-about" id="about">
        <div className="portfolio-shell portfolio-about-grid">
          <div><SectionLabel index="05 / ABOUT">A LITTLE ABOUT HOW I WORK</SectionLabel><h2>Good engineering<br /><span>starts with clarity.</span></h2></div>
          <div className="portfolio-about-copy"><p className="portfolio-about-lede">I'm Abdulsalam Korede, a software engineer focused on building useful products and dependable systems.</p><p>I enjoy working where product requirements meet technical complexity: designing APIs, connecting payment providers, structuring data, improving application security and helping teams move from an idea to a working release.</p><p>I value clear communication, maintainable code, thoughtful trade-offs and systems that are easier to operate after launch.</p><div className="portfolio-about-links"><a href="https://github.com/CTTech-troy" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ExternalLink size={13} /></a><a href="https://www.linkedin.com/in/abdulsalamkorede" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ExternalLink size={13} /></a></div></div>
        </div>
      </section>

      <section className="portfolio-contact" id="contact">
        <div className="portfolio-shell portfolio-contact-inner">
          <div><p className="portfolio-kicker">HAVE A PRODUCT OR SYSTEM TO BUILD?</p><h2>Let's make the<br /><span>next thing work.</span></h2><p>Available for remote engineering roles, backend contracts, product development and application security engagements.</p></div>
          <div className="portfolio-contact-actions"><a className="portfolio-button portfolio-button-light" href="mailto:support@ctrotech.com?subject=Engineering%20opportunity">Email me <ArrowUpRight size={17} /></a><a className="portfolio-contact-link" href="https://www.linkedin.com/in/abdulsalamkorede" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a><a className="portfolio-contact-link" href="https://github.com/CTTech-troy" target="_blank" rel="noreferrer">Review my GitHub <ArrowUpRight size={16} /></a></div>
        </div>
      </section>
    </>
  );
}
