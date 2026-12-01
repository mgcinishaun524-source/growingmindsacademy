import React, { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PageId } from './types/navigation';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { InnovationPage } from './pages/InnovationPage';
import { StudentLifePage } from './pages/StudentLifePage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { SeoHeadSync } from './seo/SeoHeadSync';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { isPlainNavigationClick } from './lib/navigation';
import {
  getRouteHref,
  normalizePathname,
  resolvePageIdFromPath,
} from './seo/routeData.mjs';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'academics',
  'innovation',
  'student-life',
  'admissions',
  'contact',
];

function getRouteStateFromWindow(): { page: PageId; isNotFound: boolean } {
  if (typeof window === 'undefined') {
    return { page: 'home', isNotFound: false };
  }

  const rawPath = window.location.pathname;
  const cleanPath = normalizePathname(rawPath);

  if (rawPath.length > 1 && rawPath.endsWith('/')) {
    window.history.replaceState(
      null,
      '',
      cleanPath + window.location.search + window.location.hash
    );
  }

  if (cleanPath === '/' && window.location.hash) {
    const hashSlug = window.location.hash.replace('#', '') as PageId;
    if (VALID_PAGES.includes(hashSlug)) {
      const upgradedPath = getRouteHref(hashSlug);
      window.history.replaceState(null, '', upgradedPath);
      return { page: hashSlug, isNotFound: false };
    }
  }

  const matchedPage = resolvePageIdFromPath(cleanPath);
  if (matchedPage) {
    return { page: matchedPage, isNotFound: false };
  }

  return { page: 'home', isNotFound: true };
}

export default function App() {
  const [{ page: currentPage, isNotFound }, setRouteState] = useState(
    getRouteStateFromWindow
  );
  const [selectedProgramme, setSelectedProgramme] = useState<string | undefined>(
    undefined
  );
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRouteState(getRouteStateFromWindow());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to hash fragment on direct arrival (e.g. /academics#programme-toddler)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.location.hash) return;
    const sectionId = window.location.hash.slice(1);
    if (!sectionId) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 260);
    return () => window.clearTimeout(timer);
  }, [currentPage]);

  const handleNavigate = (
    page: PageId,
    options?: { programme?: string; sectionId?: string }
  ) => {
    setSelectedProgramme(options?.programme);
    setRouteState({ page, isNotFound: false });

    const nextHref = getRouteHref(page, options?.sectionId);
    const currentFull = window.location.pathname + window.location.hash;
    if (currentFull !== nextHref) {
      window.history.pushState(null, '', nextHref);
    }

    if (options?.sectionId) {
      window.setTimeout(() => {
        const target = document.getElementById(options.sectionId!);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 320);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF7] text-[#17243A]">
      <SeoHeadSync currentPage={currentPage} isNotFound={isNotFound} />
      <SpeedInsights />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[12px] focus:bg-[#14264A] focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#FAFAF7] focus:shadow-lg"
      >
        Skip to main content
      </a>

      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main
        id="main-content"
        className={
          !isNotFound && currentPage === 'home'
            ? 'flex-1'
            : 'flex-1 pt-[76px] sm:pt-[86px]'
        }
      >
        {isNotFound ? (
          <section className="mx-auto flex min-h-[60vh] max-w-[1440px] flex-col items-start justify-center px-5 py-20 sm:px-8 lg:px-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C]">
              404 · Page Not Found
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#14264A]">
              This page could not be found.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#17243A]/75">
              The address you followed is unavailable. Return to the Growing Minds Academy homepage or explore 2027 admissions and programmes below.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={getRouteHref('home')}
                onClick={(e) => {
                  if (!isPlainNavigationClick(e)) return;
                  e.preventDefault();
                  handleNavigate('home');
                }}
                className="gma-btn-navy inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold"
              >
                <span>Return to Homepage</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={getRouteHref('admissions')}
                onClick={(e) => {
                  if (!isPlainNavigationClick(e)) return;
                  e.preventDefault();
                  handleNavigate('admissions');
                }}
                className="gma-btn-white gma-btn-secondary inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold"
              >
                <span>Admissions 2027</span>
              </a>
            </div>
          </section>
        ) : (
          <AnimatePresence mode="wait">
            <PageTransition pageKey={currentPage}>
              {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
              {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
              {currentPage === 'academics' && (
                <AcademicsPage onNavigate={handleNavigate} />
              )}
              {currentPage === 'innovation' && (
                <InnovationPage onNavigate={handleNavigate} />
              )}
              {currentPage === 'student-life' && (
                <StudentLifePage onNavigate={handleNavigate} />
              )}
              {currentPage === 'admissions' && (
                <AdmissionsPage
                  initialProgramme={selectedProgramme}
                  onNavigate={handleNavigate}
                />
              )}
              {currentPage === 'contact' && (
                <ContactPage onNavigate={handleNavigate} />
              )}
            </PageTransition>
          </AnimatePresence>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
