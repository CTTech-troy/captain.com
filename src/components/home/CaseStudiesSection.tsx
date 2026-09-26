import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { Link } from 'react-router-dom';
import { servicePages } from '../../data/servicePages';

export function CaseStudiesSection() {
  return (
    <section id="case-studies" aria-labelledby="case-studies-title" className="scroll-mt-20 bg-soft py-28 md:py-36">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            id="case-studies-title"
            label="Ctrotech solutions"
            title="Software built around your business." />
          
          <p className="max-w-md text-[15px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            Explore how Ctrotech approaches connected business systems, AI automation and secure cloud infrastructure.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {['business-operating-systems', 'ai-automation', 'cloud-infrastructure'].map(slug => {
            const service = servicePages.find(page => page.slug === slug)!;
            return <li key={slug} className="rounded-2xl border border-line bg-white p-6 md:p-8">
              <h3 className="font-display text-2xl font-semibold text-ink">{service.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{service.heroCopy}</p>
              <Link to={`/services/${slug}`} className="mt-6 inline-block font-medium text-forest-800 underline underline-offset-4">
                Explore {service.title}
              </Link>
            </li>;
          })}
        </ul>
      </div>
    </section>);

}
