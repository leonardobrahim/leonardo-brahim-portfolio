import React, { useEffect, useState } from 'react';
import { animate, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  BarChart3,
  MapPin,
} from 'lucide-react';
import { LocalizedContent, PersonalShared, TechCategory } from '../types';
import RaycastButton from './ui/RaycastButton';
import curriculoPDF from '../src/assets/leonardo-brahim-curriculo.pdf';

interface HeroProps {
  personal: PersonalShared;
  copy: LocalizedContent['hero'];
  techCategories: TechCategory[];
  unitLabel: string;
  onCopyEmail: () => void;
}

const barColors: Record<TechCategory['accent'], string> = {
  red: 'from-[#ff6363] to-[#ff8a65]',
  blue: 'from-[#56c2ff] to-[#38bdf8]',
  amber: 'from-amber-400 to-orange-400',
};

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const AnimatedMetric: React.FC<{ value: string; delay?: number }> = ({
  value,
  delay = 0.25,
}) => {
  const prefersReduced = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';

  const [displayNum, setDisplayNum] = useState<number>(target ?? 0);

  useEffect(() => {
    if (target === null) return;
    if (prefersReduced) {
      setDisplayNum(target);
      return;
    }

    setDisplayNum(0);
    const controls = animate(0, target, {
      duration: 0.85,
      delay,
      ease: easeOutExpo,
      onUpdate: (latest) => setDisplayNum(Math.round(latest)),
    });

    return () => controls.stop();
  }, [target, delay, prefersReduced]);

  if (target === null) return <>{value}</>;
  return (
    <>
      {displayNum}
      {suffix}
    </>
  );
};

const Hero: React.FC<HeroProps> = ({
  personal,
  copy,
  techCategories,
  unitLabel,
  onCopyEmail,
}) => {
  const maxItems = Math.max(...techCategories.map((c) => c.items.length), 1);

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-4"
    >
      <div className="max-w-5xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Choreographed Staggered Entrance */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.42, delay: 0.04, ease: easeOutExpo }}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] text-xs font-medium text-[#cdcdcd]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff6363] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff6363]" />
            </span>
            <span>{copy.availability}</span>
          </motion.div>

          {/* 2. Headline (blur 8px -> 0px) */}
          <motion.div
            initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.52, delay: 0.14, ease: easeOutExpo }}
            className="space-y-3"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] leading-[1.08] text-white">
              {personal.name}
              <span className="block mt-1.5 bg-gradient-to-r from-[#ffffff] via-[#e4e4e7] to-[#9c9c9d] bg-clip-text text-transparent text-2xl sm:text-3xl lg:text-[2rem] font-medium tracking-[-0.02em]">
                {copy.headline}
              </span>
            </h1>
          </motion.div>

          {/* 3. Bio */}
          <motion.p
            initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.48, delay: 0.24, ease: easeOutExpo }}
            className="text-base sm:text-[17px] leading-relaxed text-[#9c9c9d] max-w-xl tracking-[0.005em]"
          >
            {copy.bio}
          </motion.p>

          {/* 4. CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.34, ease: easeOutExpo }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <RaycastButton
              variant="primary"
              onClick={() =>
                document
                  .getElementById('projects')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              {copy.ctaProjects}
              <ArrowRight className="w-4 h-4" />
            </RaycastButton>

            <a
              href={curriculoPDF}
              download="Leonardo_Brahim_Curriculo.pdf"
              className="no-underline"
            >
              <RaycastButton variant="secondary">
                <Download className="w-4 h-4" />
                {copy.ctaCv}
              </RaycastButton>
            </a>

            <div className="flex items-center gap-1.5 pl-1">
              <motion.a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                whileHover={{ scale: 1.06, y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="p-2.5 rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#9c9c9d] hover:text-white hover:border-white/[0.18] transition-colors"
              >
                <Github className="w-4 h-4" />
              </motion.a>
              <motion.a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                whileHover={{ scale: 1.06, y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="p-2.5 rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#9c9c9d] hover:text-white hover:border-white/[0.18] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </motion.a>
              <motion.button
                type="button"
                onClick={onCopyEmail}
                aria-label={copy.copyEmailAria}
                title={copy.copyEmailAria}
                whileHover={{ scale: 1.06, y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="p-2.5 rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#9c9c9d] hover:text-white hover:border-white/[0.18] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Right: Raycast-style Metrics & BI Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.55, delay: 0.22, ease: easeOutExpo }}
          className="lg:col-span-5"
        >
          <div className="relative">
            {/* Soft diffused ambient glows using closest-side radial gradients */}
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-[440px] h-[440px] pointer-events-none"
              style={{
                background:
                  'radial-gradient(closest-side, rgba(255,99,99,0.22) 0%, rgba(255,99,99,0.09) 42%, rgba(255,99,99,0.02) 72%, rgba(255,99,99,0) 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-24 w-[380px] h-[380px] pointer-events-none"
              style={{
                background:
                  'radial-gradient(closest-side, rgba(86,194,255,0.14) 0%, rgba(86,194,255,0.05) 45%, rgba(86,194,255,0.01) 74%, rgba(86,194,255,0) 100%)',
              }}
            />

            <div className="relative raycast-card rounded-xl overflow-hidden">
              {/* Widget Header */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/[0.08] bg-white/[0.02]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-6 h-6 rounded-md bg-[#ff6363]/15 border border-[#ff6363]/30 flex items-center justify-center text-[#ff6363] shrink-0">
                    <BarChart3 className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-xs font-medium text-[#f4f4f6] truncate">
                    {copy.widget.title}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] text-[11px] font-mono text-[#9c9c9d] shrink-0">
                  <MapPin className="w-3 h-3 text-[#ff6363]" />
                  {copy.widget.badge}
                </span>
              </div>

              {/* 2x2 KPI Tiles */}
              <div className="p-3.5 grid grid-cols-2 gap-2.5">
                {copy.widget.kpis.map((kpi, idx) => (
                  <div
                    key={kpi.label}
                    className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.07] hover:border-white/[0.14] transition-colors"
                  >
                    <p className="text-lg font-semibold tracking-tight text-white tabular-nums">
                      <AnimatedMetric
                        value={kpi.value}
                        delay={0.28 + idx * 0.06}
                      />
                    </p>
                    <p className="text-xs font-medium text-[#cdcdcd] mt-0.5">
                      {kpi.label}
                    </p>
                    <p className="text-[11px] text-[#71717a] mt-0.5 truncate">
                      {kpi.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Stack Distribution Mini Chart */}
              <div className="px-4 pb-4 pt-1 space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-[#cdcdcd]">
                    {copy.widget.chartTitle}
                  </span>
                  <span className="font-mono text-[#71717a]">
                    {copy.widget.chartSubtitle}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {techCategories.map((cat, idx) => {
                    const ratio = cat.items.length / maxItems;
                    return (
                      <div key={cat.title} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-[#9c9c9d]">{cat.title}</span>
                          <span className="font-mono text-[#cdcdcd]">
                            {cat.items.length} {unitLabel}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: ratio }}
                            transition={{
                              duration: 0.7,
                              delay: 0.35 + idx * 0.08,
                              ease: easeOutExpo,
                            }}
                            style={{ transformOrigin: 'left' }}
                            className={`h-full w-full rounded-full bg-gradient-to-r ${barColors[cat.accent]}`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Widget Footer */}
              <div className="px-4 py-2.5 border-t border-white/[0.07] bg-white/[0.015] flex items-center justify-between text-[11px] text-[#71717a]">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {copy.widget.statusText}
                </span>
                <span className="font-mono text-[#9c9c9d]">
                  {copy.widget.focusTag}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
