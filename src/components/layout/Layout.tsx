import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Navigation } from './Navigation';
import { Footer } from './Footer';

export function Layout() {
  return (
    <div className="portfolio-app">
      <a href="#main" className="portfolio-skip-link">Skip to content</a>
      <Navigation />
      <main id="main">
        <Suspense fallback={<div className="portfolio-loading" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
