import * as React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import * as SeparatorPrimitive from '@radix-ui/react-separator';
import * as d3 from 'd3';
import type { GeoPermissibleObjects } from 'd3';
import { feature } from 'topojson-client';
import type {
  GeometryCollection,
  GeometryObject,
  Topology,
} from 'topojson-specification';
import { cn } from '../../lib/utils';
import { buildWhatsAppUrl, SCHOOL_IDENTITY } from '../../data/academyData';
import { BrandWordmark, renderBrandText } from '../BrandWordmarkText';
import { Button } from './button';

const smoothEase = [0.25, 0.1, 0.25, 1] as const;

interface ContactLinkItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  external?: boolean;
}

const CONTACT_LINKS: ContactLinkItem[] = [
  {
    icon: Mail,
    label: SCHOOL_IDENTITY.email,
    href: SCHOOL_IDENTITY.emailHref,
  },
  {
    icon: Phone,
    label: SCHOOL_IDENTITY.phoneDisplay,
    href: SCHOOL_IDENTITY.phoneHref,
  },
  {
    icon: MessageSquare,
    label: 'WhatsApp Admissions Desk',
    href: buildWhatsAppUrl(),
    external: true,
  },
];

interface GlobeWireframeProps {
  width?: number;
  height?: number;
  className?: string;
  strokeColor?: string;
  strokeWidth?: number;
  graticuleColor?: string;
  graticuleOpacity?: number;
  sphereOutlineColor?: string;
  sphereOutlineWidth?: number;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  rotateToLocation?: string | [number, number];
  rotateCities?: string[];
  rotationSpeed?: number;
  initialRotation?: [number, number];
  enableInteraction?: boolean;
  showGraticule?: boolean;
  startAsGlobe?: boolean;
  countryFillColor?: string;
  countryHoverColor?: string;
  variant?: 'wireframe' | 'wireframesolid' | 'solid';
  scale?: number;
  backgroundColor?: string;
}

interface GeoFeature {
  type: string;
  geometry: GeometryObject;
  properties: Record<string, unknown>;
}

interface WorldAtlasTopology extends Topology {
  objects: {
    countries: GeometryCollection;
  };
}

interface CustomProjection extends d3.GeoProjection {
  alpha(value: number): CustomProjection;
  alpha(): number;
}

const cityCoordinates: Record<string, [number, number]> = {
  bulawayo: [-20.15, 28.58],
  harare: [-17.8252, 31.0335],
  london: [51.5074, -0.1278],
  'new york': [40.7128, -74.006],
  dubai: [25.2048, 55.2708],
  singapore: [1.3521, 103.8198],
  sydney: [-33.8688, 151.2093],
};

function orthographicRaw(x: number, y: number): [number, number] {
  const cosy = Math.cos(y);
  return [cosy * Math.sin(x), Math.sin(y)];
}

function equirectangularRaw(lambda: number, phi: number): [number, number] {
  return [lambda, phi];
}

function interpolateProjection(
  raw0: (lambda: number, phi: number) => [number, number],
  raw1: (lambda: number, phi: number) => [number, number]
): CustomProjection {
  let t = 0;

  const createRawProjection = (
    alpha: number
  ): ((lambda: number, phi: number) => [number, number]) => {
    return (lambda: number, phi: number): [number, number] => {
      const [x0, y0] = raw0(lambda, phi);
      const [x1, y1] = raw1(lambda, phi);
      return [x0 + alpha * (x1 - x0), y0 + alpha * (y1 - y0)];
    };
  };

  const projection = d3.geoProjection(
    createRawProjection(t)
  ) as unknown as CustomProjection;

  const alphaMethod = ((value?: number): CustomProjection | number => {
    if (value !== undefined) {
      t = +value;
      const newProjection = d3.geoProjection(
        createRawProjection(t)
      ) as unknown as CustomProjection;

      if (projection.scale()) newProjection.scale(projection.scale());
      if (projection.translate())
        newProjection.translate(projection.translate());
      if (projection.rotate()) newProjection.rotate(projection.rotate());
      if (projection.precision())
        newProjection.precision(projection.precision());

      newProjection.alpha = alphaMethod as CustomProjection['alpha'];

      return newProjection;
    }
    return t;
  }) as CustomProjection['alpha'];

  projection.alpha = alphaMethod;

  return projection;
}

export function GlobeWireframe({
  width,
  height,
  className = 'aspect-square w-full max-w-150',
  strokeColor = '#14264A',
  strokeWidth = 0.75,
  graticuleColor = '#14264A',
  graticuleOpacity = 0.14,
  sphereOutlineColor = '#C9A45C',
  sphereOutlineWidth = 1.25,
  autoRotate = true,
  autoRotateSpeed = 0.35,
  rotateToLocation,
  rotateCities = [],
  rotationSpeed = 3000,
  initialRotation = [-28.58, 20.15],
  enableInteraction = true,
  showGraticule = true,
  startAsGlobe = true,
  countryFillColor,
  countryHoverColor,
  variant = 'wireframesolid',
  scale = 1,
  backgroundColor,
}: GlobeWireframeProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress] = useState(startAsGlobe ? 0 : 100);
  const [worldData, setWorldData] = useState<GeoFeature[]>([]);
  const [rotation, setRotation] = useState<[number, number]>(initialRotation);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMouse, setLastMouse] = useState([0, 0]);
  const [isVisible, setIsVisible] = useState(false);
  const rotationInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const rotationAnimFrame = useRef<number | null>(null);
  const rotationStartTime = useRef<number | null>(null);
  const rotationFrom = useRef<[number, number]>([0, 0]);
  const rotationTo = useRef<[number, number]>([0, 0]);
  const animationFrame = useRef<number | null>(null);
  const [currentCityIndex, setCurrentCityIndex] = useState(0);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const resizeObserver = useRef<ResizeObserver | null>(null);
  const rotationRef = useRef(rotation);

  useEffect(() => {
    rotationRef.current = rotation;
  }, [rotation]);

  const useResponsive = !width && !height;
  const finalWidth = useResponsive ? dimensions.width : width || 800;
  const finalHeight = useResponsive ? dimensions.height : height || 500;

  const defaultStrokeColor = strokeColor || '#14264A';
  const defaultGraticuleColor = graticuleColor || '#14264A';
  const defaultSphereOutlineColor = sphereOutlineColor || '#C9A45C';
  const defaultCountryFillColor =
    countryFillColor || (variant === 'solid' ? '#14264A' : 'none');
  const defaultBackgroundColor = backgroundColor || 'transparent';

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    const updateDimensions = () => {
      if (container && useResponsive) {
        const w = container.offsetWidth || 300;
        setDimensions({ width: w, height: w });
      }
    };

    updateDimensions();

    if (useResponsive) {
      resizeObserver.current = new ResizeObserver(updateDimensions);
      resizeObserver.current.observe(container);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(container);

    return () => {
      if (resizeObserver.current) {
        resizeObserver.current.disconnect();
      }
      observer.unobserve(container);
    };
  }, [useResponsive]);

  useEffect(() => {
    let active = true;
    const loadWorldData = async () => {
      try {
        const response = await fetch(
          'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'
        );
        const world = (await response.json()) as WorldAtlasTopology;
        const countries = feature(world, world.objects.countries)
          .features as GeoFeature[];
        if (active) setWorldData(countries);
      } catch (error) {
        console.error('Error loading world data:', error);
        const fallbackData: GeoFeature[] = [
          {
            type: 'Feature',
            geometry: {
              type: 'Polygon',
              coordinates: [
                [
                  [-180, -90],
                  [180, -90],
                  [180, 90],
                  [-180, 90],
                  [-180, -90],
                ],
              ],
            } as unknown as GeometryObject,
            properties: {},
          },
        ];
        if (active) setWorldData(fallbackData);
      }
    };
    loadWorldData();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!autoRotate || !isVisible || isDragging || rotateCities.length > 0) {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
        animationFrame.current = null;
      }
      return;
    }

    const rotate = () => {
      setRotation((prev) => [(prev[0] + autoRotateSpeed) % 360, prev[1]]);
      animationFrame.current = requestAnimationFrame(rotate);
    };

    animationFrame.current = requestAnimationFrame(rotate);

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [autoRotate, autoRotateSpeed, isVisible, isDragging, rotateCities.length]);

  const animateRotationTo = useCallback(
    (target: [number, number], duration = 1200) => {
      if (rotationAnimFrame.current) {
        cancelAnimationFrame(rotationAnimFrame.current);
      }

      rotationFrom.current = rotationRef.current;
      rotationTo.current = target;
      rotationStartTime.current = performance.now();

      const animate = (time: number) => {
        const elapsed = time - (rotationStartTime.current || 0);
        const t = Math.min(elapsed / duration, 1);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

        const lon =
          rotationFrom.current[0] +
          (rotationTo.current[0] - rotationFrom.current[0]) * eased;

        const lat =
          rotationFrom.current[1] +
          (rotationTo.current[1] - rotationFrom.current[1]) * eased;

        setRotation([lon, lat]);

        if (t < 1) {
          rotationAnimFrame.current = requestAnimationFrame(animate);
        }
      };

      rotationAnimFrame.current = requestAnimationFrame(animate);
    },
    []
  );

  useEffect(() => {
    if (rotateCities.length === 0 || !isVisible) return;

    const rotateToNextCity = () => {
      const nextIndex = (currentCityIndex + 1) % rotateCities.length;
      const city = rotateCities[nextIndex].toLowerCase();
      const coordinates = cityCoordinates[city];

      if (coordinates) {
        animateRotationTo(
          [-coordinates[1], -coordinates[0]],
          rotationSpeed * 0.6
        );
        setCurrentCityIndex(nextIndex);
      }
    };

    const city = rotateCities[currentCityIndex].toLowerCase();
    const coordinates = cityCoordinates[city];

    if (coordinates) {
      animateRotationTo(
        [-coordinates[1], -coordinates[0]],
        rotationSpeed * 0.6
      );
    }

    rotationInterval.current = setInterval(rotateToNextCity, rotationSpeed);

    return () => {
      if (rotationInterval.current) clearInterval(rotationInterval.current);
    };
  }, [
    rotateCities,
    currentCityIndex,
    rotationSpeed,
    isVisible,
    animateRotationTo,
  ]);

  useEffect(() => {
    if (!rotateToLocation) return;

    let coordinates: [number, number];
    if (typeof rotateToLocation === 'string') {
      const city = rotateToLocation.toLowerCase();
      coordinates = cityCoordinates[city] || [0, 0];
    } else {
      coordinates = rotateToLocation;
    }

    setRotation([-coordinates[1], -coordinates[0]]);
  }, [rotateToLocation]);

  const handleMouseDown = (event: React.MouseEvent) => {
    if (!enableInteraction) return;
    setIsDragging(true);
    const rect = svgRef.current?.getBoundingClientRect();
    if (rect) {
      setLastMouse([event.clientX - rect.left, event.clientY - rect.top]);
    }
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!isDragging || !enableInteraction) return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    const currentMouse = [event.clientX - rect.left, event.clientY - rect.top];
    const dx = currentMouse[0] - lastMouse[0];
    const dy = currentMouse[1] - lastMouse[1];

    const t = progress / 100;
    const sensitivity = variant === 'wireframe' ? (t < 0.5 ? 0.5 : 0.25) : 0.5;

    setRotation((prev) => [
      prev[0] + dx * sensitivity,
      Math.max(-90, Math.min(90, prev[1] - dy * sensitivity)),
    ]);

    setLastMouse(currentMouse);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (!svgRef.current || worldData.length === 0 || !isVisible) return;
    if (useResponsive && dimensions.width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    let finalCountryFill = 'none';
    let finalStrokeWidth = strokeWidth;
    let finalOpacity = 1.0;
    let renderGraticule = showGraticule;
    let finalGraticuleOpacity = graticuleOpacity;
    let finalSphereOutlineWidth = sphereOutlineWidth;

    if (variant === 'wireframe') {
      finalCountryFill = 'none';
      finalStrokeWidth = strokeWidth;
      finalOpacity = 1.0;
      renderGraticule = showGraticule;
      finalGraticuleOpacity = graticuleOpacity;
      finalSphereOutlineWidth = sphereOutlineWidth;
    } else if (variant === 'wireframesolid') {
      finalCountryFill = 'none';
      finalStrokeWidth = strokeWidth;
      finalOpacity = 0.72;
      renderGraticule = showGraticule;
      finalGraticuleOpacity = graticuleOpacity;
      finalSphereOutlineWidth = sphereOutlineWidth;
    } else if (variant === 'solid') {
      finalCountryFill = defaultCountryFillColor;
      finalStrokeWidth = strokeWidth * 0.5;
      finalOpacity = 0.3;
      renderGraticule = false;
      finalGraticuleOpacity = 0;
      finalSphereOutlineWidth = 1.5;
    }

    if (defaultBackgroundColor !== 'transparent') {
      const radius = (Math.min(finalWidth, finalHeight) / 2) * scale * 0.9;
      svg
        .append('circle')
        .attr('cx', finalWidth / 2)
        .attr('cy', finalHeight / 2)
        .attr('r', radius)
        .attr('fill', defaultBackgroundColor);
    }

    let projection: d3.GeoProjection | CustomProjection;
    const path = d3.geoPath();

    if (variant === 'wireframe') {
      const t = progress / 100;
      const alpha = Math.pow(t, 0.5);

      const baseScale = Math.min(finalWidth, finalHeight) / 2;
      const scaleRange = d3
        .scaleLinear()
        .domain([0, 1])
        .range([baseScale * 0.9 * scale, baseScale * 0.54 * scale]);
      const baseRotate = d3.scaleLinear().domain([0, 1]).range([0, 0]);

      projection = interpolateProjection(orthographicRaw, equirectangularRaw)
        .scale(scaleRange(alpha))
        .translate([finalWidth / 2, finalHeight / 2])
        .rotate([baseRotate(alpha) + rotation[0], rotation[1]])
        .precision(0.1);

      (projection as CustomProjection).alpha(alpha);
      path.projection(projection);
    } else {
      projection = d3
        .geoOrthographic()
        .scale((Math.min(finalWidth, finalHeight) / 2) * scale * 0.9)
        .translate([finalWidth / 2, finalHeight / 2])
        .rotate([rotation[0], rotation[1]])
        .precision(0.1);

      path.projection(projection);
    }

    if (renderGraticule && finalGraticuleOpacity > 0) {
      try {
        const graticule = d3.geoGraticule();
        const graticulePath = path(graticule());
        if (graticulePath) {
          svg
            .append('path')
            .datum(graticule())
            .attr('d', graticulePath)
            .attr('fill', 'none')
            .attr('stroke', defaultGraticuleColor)
            .attr('stroke-width', 0.85)
            .attr('opacity', finalGraticuleOpacity);
        }
      } catch (error) {
        console.error('Error creating graticule:', error);
      }
    }

    svg
      .selectAll('.country')
      .data(worldData)
      .enter()
      .append('path')
      .attr('class', 'country')
      .attr('d', (d: GeoFeature) => {
        try {
          const pathString = path(d as unknown as GeoPermissibleObjects);
          if (!pathString) return '';
          if (
            typeof pathString === 'string' &&
            (pathString.includes('NaN') || pathString.includes('Infinity'))
          ) {
            return '';
          }
          return pathString;
        } catch {
          return '';
        }
      })
      .attr('fill', finalCountryFill)
      .attr('stroke', defaultStrokeColor)
      .attr('stroke-width', finalStrokeWidth)
      .attr('opacity', finalOpacity)
      .style('visibility', function (this: SVGPathElement) {
        const pathData = d3.select(this).attr('d');
        return pathData && pathData.length > 0 && !pathData.includes('NaN')
          ? 'visible'
          : 'hidden';
      })
      .on('mouseenter', function (this: SVGPathElement) {
        if (countryHoverColor && variant === 'solid') {
          d3.select(this).attr('fill', countryHoverColor);
        }
      })
      .on('mouseleave', function (this: SVGPathElement) {
        if (variant === 'solid') {
          d3.select(this).attr('fill', finalCountryFill);
        }
      });

    // Keep clean globe graticule and borders without decorative circular dot markers

    try {
      const sphereOutline = path({ type: 'Sphere' });
      if (sphereOutline) {
        svg
          .append('path')
          .datum({ type: 'Sphere' })
          .attr('d', sphereOutline)
          .attr('fill', 'none')
          .attr('stroke', defaultSphereOutlineColor)
          .attr('stroke-width', finalSphereOutlineWidth)
          .attr('opacity', variant === 'wireframe' ? 0.9 : 0.72);
      }
    } catch (error) {
      console.error('Error creating sphere outline:', error);
    }
  }, [
    worldData,
    progress,
    rotation,
    isVisible,
    finalWidth,
    finalHeight,
    defaultStrokeColor,
    strokeWidth,
    defaultGraticuleColor,
    graticuleOpacity,
    defaultSphereOutlineColor,
    sphereOutlineWidth,
    showGraticule,
    defaultCountryFillColor,
    countryHoverColor,
    variant,
    scale,
    defaultBackgroundColor,
    useResponsive,
    dimensions.width,
  ]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <svg
        ref={svgRef}
        width={finalWidth}
        height={finalHeight}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        aria-label="Interactive wireframe globe centered on Bulawayo, Zimbabwe"
        className={
          useResponsive
            ? 'w-full h-full opacity-0 transition-opacity duration-700'
            : ''
        }
        style={{
          cursor: enableInteraction
            ? isDragging
              ? 'grabbing'
              : 'grab'
            : 'default',
          opacity: useResponsive ? (dimensions.width > 0 ? 1 : 0) : 1,
        }}
      />
    </div>
  );
}

const FormDots = React.forwardRef<
  React.ComponentRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(
  (
    { className, orientation = 'horizontal', decorative = true, ...props },
    ref
  ) => {
    const isHorizontal = orientation === 'horizontal';
    return (
      <SeparatorPrimitive.Root
        ref={ref}
        decorative={decorative}
        orientation={orientation}
        className={cn(
          'shrink-0 flex items-center justify-center overflow-hidden',
          isHorizontal ? 'w-full' : 'h-full',
          className
        )}
        {...props}
      >
        <div
          className={cn(
            'bg-[#14264A]/12',
            isHorizontal ? 'my-1.5 h-px w-full' : 'mx-1.5 h-full w-px'
          )}
        />
      </SeparatorPrimitive.Root>
    );
  }
);
FormDots.displayName = 'FormDots';

export interface ContactWithGlobeProps {
  title?: string;
  subtitle?: string;
  description?: string;
  className?: string;
  id?: string;
  headingAs?: 'h1' | 'h2';
  hideHeader?: boolean;
}

export default function ContactWithGlobe({
  title = 'Get in touch with our team.',
  subtitle = '05 · Contact & Enquiries',
  description = 'Speak directly with Growing Minds Academy in Bulawayo regarding 2027 admissions, curriculum questions, or scheduling a campus visit.',
  className,
  id,
  headingAs = 'h2',
  hideHeader = false,
}: ContactWithGlobeProps) {
  const HeadingTag = headingAs === 'h1' ? motion.h1 : motion.h2;
  const ColumnHeadingTag = hideHeader ? 'h2' : 'h3';
  const [fullName, setFullName] = useState('');
  const [stageOrTopic, setStageOrTopic] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (honeypot.trim().length > 0) {
      return;
    }
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setErrorMessage(
        'Please complete your name, email address, and message before submitting.'
      );
      return;
    }
    setErrorMessage(null);
    setSubmitted(true);
  };

  const resetForm = () => {
    setFullName('');
    setStageOrTopic('');
    setEmail('');
    setMessage('');
    setErrorMessage(null);
    setSubmitted(false);
  };

  const buildPrefilledWhatsApp = () => {
    const lines = [
      'Hello Growing Minds Academy,',
      `Name: ${fullName.trim()}`,
      stageOrTopic.trim() ? `Stage / Topic: ${stageOrTopic.trim()}` : '',
      `Email: ${email.trim()}`,
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
    return buildWhatsAppUrl(lines);
  };

  const buildPrefilledMailto = () => {
    const subject = encodeURIComponent(
      `GMA Enquiry — ${stageOrTopic.trim() || 'General'} (${fullName.trim()})`
    );
    const body = encodeURIComponent(
      `Name: ${fullName.trim()}\nEmail: ${email.trim()}\nStage / Topic: ${
        stageOrTopic.trim() || 'General Enquiry'
      }\n\n${message.trim()}`
    );
    return `${SCHOOL_IDENTITY.emailHref}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id={id}
      className={cn(
        'gma-grain-overlay gma-light-warm relative w-full overflow-hidden border-b border-[#14264A]/12 bg-[#FAFAF7] py-20 sm:py-28',
        className
      )}
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {!hideHeader && (
          <div className="mx-auto mb-14 flex max-w-2xl flex-col items-center gap-4 text-center">
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: smoothEase }}
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A45C] tabular-nums"
            >
              {renderBrandText(subtitle)}
            </motion.p>

            <HeadingTag
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: smoothEase }}
              className="font-display text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.08] tracking-[0.015em] text-[#14264A]"
            >
              {title}
            </HeadingTag>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: smoothEase }}
              className="max-w-lg text-base leading-relaxed text-[#17243A]/72"
            >
              {renderBrandText(description)}
            </motion.p>
          </div>
        )}

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left Column: Direct Channels + Interactive Globe */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.15, ease: smoothEase }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1.5">
              <ColumnHeadingTag className="font-display text-2xl font-semibold text-[#14264A]">
                Get in touch
              </ColumnHeadingTag>
              <p className="max-w-sm text-sm leading-relaxed text-[#17243A]/70">
                Reach out to our Bulawayo admissions and administration office directly via any channel below.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {CONTACT_LINKS.map(({ icon: Icon, label, href, external }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: 0.2 + i * 0.08,
                    ease: smoothEase,
                  }}
                  className="group flex w-fit items-center gap-3 text-sm font-medium text-[#17243A]/78 transition-colors duration-200 hover:text-[#14264A]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border border-[#14264A]/12 bg-gradient-to-b from-[#FFFFFF] to-[#F6F5EF] shadow-[inset_0_1px_0_#FFFFFF,0_4px_12px_-4px_rgba(16,29,55,0.12)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[#C9A45C] group-hover:from-[#213B6E] group-hover:to-[#14264A]">
                    <Icon className="h-4 w-4 text-[#14264A] transition-colors duration-200 group-hover:text-[#C9A45C]" />
                  </div>
                  <span className="break-all">{label}</span>
                </motion.a>
              ))}
            </div>

            <div className="relative mt-2 h-60 overflow-hidden border-t border-[#14264A]/10 pt-2">
              <GlobeWireframe
                className="absolute top-0 left-0 aspect-square w-full max-w-full"
                variant="wireframesolid"
                autoRotate
                autoRotateSpeed={0.35}
                initialRotation={[-28.58, 20.15]}
                strokeColor="#14264A"
                graticuleColor="#14264A"
                sphereOutlineColor="#C9A45C"
                strokeWidth={0.75}
                graticuleOpacity={0.14}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#FAFAF7] via-[#FAFAF7]/70 to-transparent" />
              <div className="pointer-events-none absolute bottom-2 left-0 flex items-center text-[11px] font-semibold uppercase tracking-[0.16em] text-[#14264A]/65">
                <span>{SCHOOL_IDENTITY.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Elevated Message Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.25, ease: smoothEase }}
            className="gma-surface-elevated p-6 sm:p-8"
          >
            {submitted ? (
              <div className="flex flex-col gap-5 py-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-[#C9A45C]" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C9A45C]">
                      Message Prepared
                    </p>
                    <ColumnHeadingTag className="font-display text-xl font-semibold text-[#14264A]">
                      Thank you, {fullName}.
                    </ColumnHeadingTag>
                  </div>
                </div>

                <FormDots />

                <p className="text-sm leading-relaxed text-[#17243A]/78">
                  Your message has been prepared for{' '}
                  <BrandWordmark className="text-[1.14em] text-[#14264A]" />. Send it immediately through our official WhatsApp desk or your default email client so our team in Bulawayo receives it directly.
                </p>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <a
                    href={buildPrefilledWhatsApp()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gma-btn-navy inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider"
                  >
                    <span>Send via WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={buildPrefilledMailto()}
                    className="gma-btn-white gma-btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider"
                  >
                    <span>Open Email Client</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="gma-btn-glass-light gma-btn-compact w-fit px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Write another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-globe-website">Website</label>
                  <input
                    id="contact-globe-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>
                <div>
                  <ColumnHeadingTag className="font-display text-xl font-semibold text-[#14264A] mb-0.5">
                    Send a message
                  </ColumnHeadingTag>
                  <p className="text-sm text-[#17243A]/68">
                    Fill out the form and connect directly with our admissions office.
                  </p>
                </div>

                <FormDots />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-globe-name"
                      className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#17243A]/60"
                    >
                      Parent / Full Name
                    </label>
                    <input
                      id="contact-globe-name"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Tendai Moyo"
                      required
                      className="gma-input w-full px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-globe-stage"
                      className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#17243A]/60"
                    >
                      Stage or Topic
                    </label>
                    <input
                      id="contact-globe-stage"
                      type="text"
                      value={stageOrTopic}
                      onChange={(e) => setStageOrTopic(e.target.value)}
                      placeholder="ECD A / 2027 Admissions"
                      className="gma-input w-full px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-globe-email"
                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#17243A]/60"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-globe-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="family@example.com"
                    required
                    className="gma-input w-full px-4 py-2.5 text-sm"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-globe-message"
                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#17243A]/60"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-globe-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your question, preferred programme, or request a Bulawayo campus visit"
                    rows={4}
                    required
                    className="gma-input w-full resize-none px-4 py-3 text-sm"
                  />
                </div>

                {errorMessage && (
                  <p role="alert" className="text-xs font-medium text-[#8B2635]">
                    {errorMessage}
                  </p>
                )}

                <p className="text-[11px] leading-relaxed text-[#17243A]/60">
                  Details entered here remain private in your browser until you choose to send via WhatsApp or email to Growing Minds Academy.
                </p>

                <Button
                  type="submit"
                  size="lg"
                  className="group w-fit px-8 text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <span>Submit</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
