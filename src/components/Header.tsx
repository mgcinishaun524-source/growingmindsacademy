import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import {
  ACADEMIC_PROGRAMMES,
  NAV_ITEMS,
  SCHOOL_IDENTITY,
} from '../data/academyData';
import { PageId } from '../types/navigation';
import { GMA_EASE } from '../motion/gmaMotion';
import { CrestMark } from './CrestMark';
import { getRouteHref } from '../seo/routeData.mjs';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (
    page: PageId,
    options?: { programme?: string; sectionId?: string }
  ) => void;
}

interface DropdownSubItem {
  label: string;
  index: string;
  sectionId?: string;
}

const DROPDOWN_GROUPS: Partial<Record<PageId, DropdownSubItem[]>> = {
  about: [
    { index: '01', label: 'Our Story & Philosophy', sectionId: 'about-story' },
    { index: '02', label: 'Vision & Mission', sectionId: 'about-mission' },
    { index: '03', label: 'Core Values', sectionId: 'about-values' },
    { index: '04', label: 'School Leadership', sectionId: 'about-leadership' },
  ],
  academics: ACADEMIC_PROGRAMMES.map((prog) => ({
    index: prog.index,
    label: prog.title,
    sectionId: `programme-${prog.id}`,
  })),
};

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<PageId | null>(null);
  const [mobileAcademicsOpen, setMobileAcademicsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const isHeroOverlay = currentPage === 'home' && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [mobileMenuOpen]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageId,
    options?: { programme?: string; sectionId?: string }
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      setMobileMenuOpen(false);
      setOpenDropdown(null);
      return;
    }
    e.preventDefault();
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    onNavigate(page, options);
  };

  return (
    <>
      <div className="pointer-events-none fixed top-0 inset-x-0 z-40 px-3 pt-2.5 sm:px-6 sm:pt-3.5 lg:px-10">
        <header
          onMouseLeave={() => setOpenDropdown(null)}
          className={`pointer-events-auto relative mx-auto max-w-[1440px] rounded-[20px] transition-all duration-300 ${
            isHeroOverlay
              ? 'gma-glass-nav-dark text-[#FAFAF7]'
              : 'gma-glass-nav-light text-[#14264A]'
          }`}
        >
          <div
            className={`flex items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 transition-[height] duration-300 ${
              scrolled ? 'h-[58px]' : 'h-[66px]'
            }`}
          >
            {/* Brand Logo + Wordmark */}
            <a
              href={getRouteHref('home')}
              onClick={(e) => handleAnchorClick(e, 'home')}
              className="flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer text-left transition-opacity duration-150 hover:opacity-85 rounded-[12px] py-1 pr-1"
            >
              <CrestMark
                variant={isHeroOverlay ? 'light' : 'navy'}
                className="h-7 w-7 shrink-0"
              />
              <span className="font-display text-base sm:text-lg tracking-[0.015em]">
                {SCHOOL_IDENTITY.name}
              </span>
            </a>

            {/* Desktop Architectural Navigation with Grouped Dropdowns */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-4 xl:gap-6"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = currentPage === item.id;
                const subItems = DROPDOWN_GROUPS[item.id];
                const isDropdownOpen = openDropdown === item.id;

                return (
                  <div
                    key={item.id}
                    className="relative flex items-center"
                    onMouseEnter={() =>
                      subItems ? setOpenDropdown(item.id) : setOpenDropdown(null)
                    }
                  >
                    <a
                      href={getRouteHref(item.id)}
                      onClick={(e) => handleAnchorClick(e, item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`group relative rounded-[10px] px-2 py-1.5 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                        isHeroOverlay
                          ? isActive
                            ? 'text-[#FAFAF7]'
                            : 'text-[#FAFAF7]/78 hover:text-[#FAFAF7] hover:bg-[#FAFAF7]/8'
                          : isActive
                            ? 'text-[#14264A]'
                            : 'text-[#17243A]/72 hover:text-[#14264A] hover:bg-[#14264A]/5'
                      }`}
                    >
                      {item.label}
                      {isActive && !prefersReducedMotion ? (
                        <motion.span
                          layoutId="header-active-underline"
                          transition={{ duration: 0.25, ease: GMA_EASE }}
                          className="absolute inset-x-2 bottom-0.5 h-[2px] rounded-full bg-[#C9A45C]"
                        />
                      ) : (
                        <span
                          className={`absolute inset-x-2 bottom-0.5 h-[2px] rounded-full bg-[#C9A45C] transition-transform duration-200 origin-left ${
                            isActive
                              ? 'scale-x-100'
                              : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      )}
                    </a>

                    {subItems && (
                      <button
                        type="button"
                        aria-expanded={isDropdownOpen}
                        aria-label={`Toggle ${item.label} submenu`}
                        onClick={() =>
                          setOpenDropdown((prev) =>
                            prev === item.id ? null : item.id
                          )
                        }
                        className={`ml-0.5 rounded-[8px] p-1 transition-all duration-150 cursor-pointer ${
                          isHeroOverlay
                            ? 'text-[#FAFAF7]/65 hover:text-[#C9A45C] hover:bg-[#FAFAF7]/8'
                            : 'text-[#17243A]/55 hover:text-[#14264A] hover:bg-[#14264A]/5'
                        } ${isDropdownOpen ? 'rotate-180' : ''}`}
                      >
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {/* Frosted iOS Architectural Dropdown */}
                    <AnimatePresence>
                      {subItems && isDropdownOpen && (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: 8, scale: 0.98 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 4, scale: 0.98 }
                          }
                          transition={{ duration: 0.2, ease: GMA_EASE }}
                          className={`absolute left-0 top-full mt-3 w-64 p-2 ${
                            isHeroOverlay
                              ? 'gma-glass-3 text-[#FAFAF7]'
                              : 'gma-glass-2 text-[#14264A]'
                          }`}
                        >
                          <div className="space-y-0.5">
                            {subItems.map((sub) => (
                              <a
                                key={sub.label}
                                href={getRouteHref(item.id, sub.sectionId)}
                                onClick={(e) =>
                                  handleAnchorClick(e, item.id, {
                                    sectionId: sub.sectionId,
                                  })
                                }
                                className={`flex w-full items-center gap-3 rounded-[12px] px-3 py-2.5 text-left text-xs font-medium transition-all duration-150 cursor-pointer ${
                                  isHeroOverlay
                                    ? 'hover:bg-[#FAFAF7]/10 hover:text-[#C9A45C]'
                                    : 'hover:bg-[#14264A]/6 hover:text-[#14264A]'
                                }`}
                              >
                                <span className="text-[11px] font-semibold text-[#C9A45C] tabular-nums">
                                  {sub.index}
                                </span>
                                <span>{sub.label}</span>
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Primary Admissions Action + Mobile Drawer Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={getRouteHref('admissions')}
                onClick={(e) => handleAnchorClick(e, 'admissions')}
                aria-current={currentPage === 'admissions' ? 'page' : undefined}
                className={`hidden sm:inline-flex items-center justify-center gma-btn-compact px-5 py-2.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 cursor-pointer ${
                  currentPage === 'admissions'
                    ? 'gma-btn-gold'
                    : isHeroOverlay
                      ? 'gma-btn-gold'
                      : 'gma-btn-navy'
                }`}
              >
                Admissions
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={
                  mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
                }
                className={`inline-flex lg:hidden h-10 w-10 items-center justify-center gma-btn-compact cursor-pointer ${
                  isHeroOverlay
                    ? 'gma-btn-glass-dark'
                    : 'gma-btn-glass-light'
                }`}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Subtle GPU-Composited Scroll Progress Hairline */}
          {!prefersReducedMotion && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden rounded-b-[20px]">
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="h-full w-full origin-left bg-[#C9A45C]/85"
                aria-hidden="true"
              />
            </div>
          )}
        </header>
      </div>

      {/* Full-Screen Frosted Mobile Navigation Experience */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: GMA_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#101D37]/92 backdrop-blur-2xl px-6 py-6 text-[#FAFAF7] lg:hidden overflow-y-auto"
          >
            <div>
              {/* Mobile Top Close Bar */}
              <div className="flex items-center justify-between border-b border-[#FAFAF7]/14 pb-5 mb-6">
                <a
                  href={getRouteHref('home')}
                  onClick={(e) => handleAnchorClick(e, 'home')}
                  className="flex items-center gap-3"
                >
                  <CrestMark variant="light" className="h-7 w-7 shrink-0" />
                  <span className="font-display text-base tracking-[0.015em]">
                    {SCHOOL_IDENTITY.name}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="gma-btn-glass-dark gma-btn-compact inline-flex h-11 w-11 items-center justify-center cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav
                aria-label="Mobile Navigation"
                className="space-y-1.5 border-b border-[#FAFAF7]/12 pb-6"
              >
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = currentPage === item.id;
                  const isAcademics = item.id === 'academics';

                  return (
                    <div
                      key={item.id}
                      className={`rounded-[16px] px-3 transition-colors ${
                        isActive ? 'bg-[#FAFAF7]/10' : 'hover:bg-[#FAFAF7]/6'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <a
                          href={getRouteHref(item.id)}
                          onClick={(e) => handleAnchorClick(e, item.id)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex flex-1 items-center justify-between py-3.5 text-left font-display text-2xl font-semibold min-h-[52px] cursor-pointer transition-colors ${
                            isActive
                              ? 'text-[#C9A45C]'
                              : 'text-[#FAFAF7] hover:text-[#C9A45C]'
                          }`}
                        >
                          <span>{item.label}</span>
                          {!isAcademics && (
                            <span className="text-xs font-normal text-[#FAFAF7]/45 tabular-nums">
                              0{idx + 1}
                            </span>
                          )}
                        </a>

                        {isAcademics && (
                          <button
                            type="button"
                            onClick={() =>
                              setMobileAcademicsOpen((prev) => !prev)
                            }
                            aria-expanded={mobileAcademicsOpen}
                            aria-label="Expand Academic Stages"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] text-[#C9A45C] hover:bg-[#FAFAF7]/8 cursor-pointer"
                          >
                            <ChevronDown
                              className={`h-5 w-5 transition-transform duration-200 ${
                                mobileAcademicsOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {isAcademics && mobileAcademicsOpen && (
                        <div className="mb-3 space-y-1 border-t border-[#FAFAF7]/10 pt-2 pl-2">
                          {ACADEMIC_PROGRAMMES.map((prog) => (
                            <a
                              key={prog.id}
                              href={getRouteHref('academics', `programme-${prog.id}`)}
                              onClick={(e) =>
                                handleAnchorClick(e, 'academics', {
                                  sectionId: `programme-${prog.id}`,
                                })
                              }
                              className="flex w-full items-center gap-3 rounded-[12px] px-3 py-2.5 text-left text-sm text-[#FAFAF7]/80 hover:bg-[#FAFAF7]/8 hover:text-[#C9A45C] min-h-[44px] cursor-pointer"
                            >
                              <span className="text-xs text-[#C9A45C] tabular-nums">
                                {prog.index}
                              </span>
                              <span>{prog.title}</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              <div className="mt-7">
                <a
                  href={getRouteHref('admissions')}
                  onClick={(e) => handleAnchorClick(e, 'admissions')}
                  className="gma-btn-gold block w-full px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.14em] min-h-[52px] cursor-pointer"
                >
                  Admissions 2027 · Enquire Now
                </a>
              </div>
            </div>

            <div className="mt-8 rounded-[18px] border border-[#FAFAF7]/14 bg-[#FAFAF7]/5 p-4 text-xs text-[#FAFAF7]/72 space-y-1.5">
              <p className="text-[#FAFAF7] font-medium">
                {SCHOOL_IDENTITY.location}
              </p>
              <p className="tabular-nums">{SCHOOL_IDENTITY.phoneDisplay}</p>
              <p className="break-all">{SCHOOL_IDENTITY.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
