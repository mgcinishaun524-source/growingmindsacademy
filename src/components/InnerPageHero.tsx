import React, { useId } from 'react';
import { renderBrandText } from './BrandWordmarkText';
import { resolveLocalWebpAndDimensions } from './EditorialImage';
import { isPlainNavigationClick } from '../lib/navigation';

export interface InnerPageHeroAction {
  label: string;
  onClick?: () => void;
  href?: string;
  targetBlank?: boolean;
}

export interface InnerPageHeroFooterItem {
  label: string;
  sublabel?: string;
  onClick?: () => void;
  href?: string;
  active?: boolean;
}

export interface InnerPageHeroProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  primaryAction: InnerPageHeroAction;
  secondaryAction?: InnerPageHeroAction;
  footerLabel?: string;
  footerItems?: InnerPageHeroFooterItem[];
}

export const InnerPageHero: React.FC<InnerPageHeroProps> = ({
  title,
  description,
  imageSrc,
  imageAlt,
  primaryAction,
  secondaryAction,
  footerLabel,
  footerItems,
}) => {
  const rawId = useId();
  const clipId = `gma-hero-curves-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const resolved = resolveLocalWebpAndDimensions(imageSrc);

  const renderAction = (
    action: InnerPageHeroAction,
    variant: 'primary' | 'secondary'
  ) => {
    const className =
      variant === 'primary'
        ? 'gma-btn-navy gma-btn-compact inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold whitespace-nowrap cursor-pointer'
        : 'gma-btn-white gma-btn-compact inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold whitespace-nowrap cursor-pointer';

    if (action.href) {
      return (
        <a
          href={action.href}
          target={action.targetBlank ? '_blank' : undefined}
          rel={action.targetBlank ? 'noopener noreferrer' : undefined}
          onClick={(e) => {
            if (action.targetBlank || !action.onClick) return;
            if (!isPlainNavigationClick(e)) return;
            e.preventDefault();
            action.onClick();
          }}
          className={className}
        >
          <span>{action.label}</span>
        </a>
      );
    }

    return (
      <button type="button" onClick={action.onClick} className={className}>
        <span>{action.label}</span>
      </button>
    );
  };

  return (
    <section className="relative overflow-hidden border-b border-[#14264A]/12 bg-[#FAFAF7]">
      {/* Hidden SVG defining the signature dual-curve architectural photo windows */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        focusable="false"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            {/* Left sweeping U-ribbon cutout */}
            <path d="M 0.24 0 C 0.13 0.25, 0.05 0.45, 0.06 0.67 C 0.07 0.85, 0.18 0.90, 0.29 0.89 C 0.39 0.88, 0.45 0.72, 0.49 0.48 C 0.53 0.28, 0.53 0.12, 0.51 0 Z" />
            {/* Right rising dome arch cutout flush to bottom and right edges */}
            <path d="M 0.41 1 C 0.45 0.83, 0.51 0.61, 0.58 0.42 C 0.67 0.20, 0.81 0.13, 1 0.16 L 1 1 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Desktop Right-Edge Bleed Photography Frame */}
      <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[50%]">
        <div
          className="relative h-full w-full overflow-hidden bg-[#14264A]/10"
          style={{ clipPath: `url(#${clipId})` }}
        >
          <picture className="block h-full w-full">
            {resolved.webpSrc && <source srcSet={resolved.webpSrc} type="image/webp" />}
            <img
              src={imageSrc}
              alt={imageAlt}
              width={resolved.width}
              height={resolved.height}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </picture>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-[#101D37]/15 via-transparent to-[#FAFAF7]/10"
          />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center lg:min-h-[580px] lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="py-12 sm:py-16 lg:col-span-6 lg:py-20 lg:pr-10">
            <h1 className="max-w-[16ch] font-display text-[clamp(2.55rem,4.4vw,4.15rem)] leading-[1.06] tracking-[0.015em] text-[#14264A]">
              <span>{renderBrandText(title)}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 28 28"
                className="ml-2 inline-block h-[0.42em] w-[0.42em] align-baseline text-[#14264A] -translate-y-[0.18em]"
                fill="none"
              >
                <path
                  d="M4 15L14 4"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M11 21L23 15"
                  stroke="#C9A45C"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </h1>

            <p className="mt-6 max-w-[520px] text-base sm:text-lg leading-[1.65] text-[#17243A]/75">
              {renderBrandText(description)}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {renderAction(primaryAction, 'primary')}
              {secondaryAction && renderAction(secondaryAction, 'secondary')}
            </div>

            {(footerLabel || (footerItems && footerItems.length > 0)) && (
              <div className="mt-12 sm:mt-14">
                {footerLabel && (
                  <p className="text-xs font-medium text-[#17243A]/55">
                    {footerLabel}
                  </p>
                )}
                {footerItems && footerItems.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2.5">
                    {footerItems.map((item) => {
                      const content = (
                        <>
                          {item.sublabel && (
                            <span className="mr-1.5 text-[11px] font-semibold text-[#C9A45C] tabular-nums">
                              {item.sublabel}
                            </span>
                          )}
                          <span>{item.label}</span>
                        </>
                      );

                      const itemClass = `text-sm font-semibold tracking-tight transition-colors duration-200 cursor-pointer ${
                        item.active
                          ? 'text-[#14264A] underline decoration-[#C9A45C] decoration-2 underline-offset-4'
                          : 'text-[#17243A]/52 hover:text-[#14264A]'
                      }`;

                      if (item.href) {
                        return (
                          <a
                            key={item.label}
                            href={item.href}
                            onClick={(e) => {
                              if (!item.onClick) return;
                              if (!isPlainNavigationClick(e)) return;
                              e.preventDefault();
                              item.onClick();
                            }}
                            className={itemClass}
                          >
                            {content}
                          </a>
                        );
                      }

                      if (item.onClick) {
                        return (
                          <button
                            key={item.label}
                            type="button"
                            onClick={item.onClick}
                            className={itemClass}
                          >
                            {content}
                          </button>
                        );
                      }

                      return (
                        <span
                          key={item.label}
                          className="text-sm font-semibold tracking-tight text-[#17243A]/52"
                        >
                          {content}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile / Tablet Curved Dual-Photo Frame */}
          <div className="pb-10 lg:hidden">
            <div className="relative mx-auto h-[300px] sm:h-[380px] w-full overflow-hidden">
              <div
                className="relative h-full w-full overflow-hidden bg-[#14264A]/10"
                style={{ clipPath: `url(#${clipId})` }}
              >
                <picture className="block h-full w-full">
                  {resolved.webpSrc && <source srcSet={resolved.webpSrc} type="image/webp" />}
                  <img
                    src={imageSrc}
                    alt={imageAlt}
                    width={resolved.width}
                    height={resolved.height}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#101D37]/15 via-transparent to-[#FAFAF7]/10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
