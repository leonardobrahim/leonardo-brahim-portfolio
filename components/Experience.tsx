import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { Briefcase, GraduationCap, Globe } from 'lucide-react';
import {
  Education,
  Experience as ExperienceType,
  Language,
  LocalizedContent,
} from '../types';
import Reveal from './ui/Reveal';

interface ExperienceProps {
  experience: ExperienceType[];
  education: Education[];
  languages: Language[];
  copy: LocalizedContent['experienceSection'];
}

const Experience: React.FC<ExperienceProps> = ({
  experience,
  education,
  languages,
  copy,
}) => {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 62%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="mb-10">
            <p className="text-xs font-mono uppercase tracking-widest text-[#ff6363] mb-2">
              {copy.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              {copy.title}
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Experiência Profissional com Timeline Progressiva */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#f4f4f6]">
              <span className="w-7 h-7 rounded-lg bg-[#ff6363]/15 border border-[#ff6363]/30 flex items-center justify-center text-[#ff6363]">
                <Briefcase className="w-3.5 h-3.5" />
              </span>
              <span>{copy.experienceHeading}</span>
            </div>

            <div ref={timelineRef} className="relative pl-7 space-y-5">
              {/* Background vertical rail */}
              <div
                aria-hidden="true"
                className="absolute left-[9px] top-3 bottom-3 w-[2px] rounded-full bg-white/[0.08]"
              />

              {/* Progressive scroll-linked fill rail */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
                className="absolute left-[9px] top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-[#ff6363] via-[#ff8a65] to-[#56c2ff]"
              />

              {experience.map((job, idx) => (
                <div key={`${job.company}-${job.period}`} className="relative">
                  {/* Milestone node dot */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.6, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 24,
                      delay: idx * 0.08,
                    }}
                    className="absolute -left-7 top-6 w-5 h-5 rounded-full bg-[#07080a] border-2 border-[#ff6363] flex items-center justify-center shadow-[0_0_14px_rgba(255,99,99,0.5)]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6363]" />
                  </motion.span>

                  <Reveal delay={idx * 0.08}>
                    <div className="raycast-card raycast-card-hover rounded-xl p-6 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-semibold text-white">
                            {job.role}
                          </h3>
                          <p className="text-sm text-[#cdcdcd] mt-0.5">
                            {job.company}
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-md text-xs font-mono text-[#ff6363] bg-[#ff6363]/10 border border-[#ff6363]/25 shrink-0">
                          {job.period}
                        </span>
                      </div>

                      <ul className="space-y-2 text-sm text-[#9c9c9d] leading-relaxed">
                        {job.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/30 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>

          {/* Formação & Idiomas */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#f4f4f6]">
                <span className="w-7 h-7 rounded-lg bg-[#56c2ff]/15 border border-[#56c2ff]/30 flex items-center justify-center text-[#56c2ff]">
                  <GraduationCap className="w-3.5 h-3.5" />
                </span>
                <span>{copy.educationHeading}</span>
              </div>

              <div className="space-y-3">
                {education.map((edu, idx) => (
                  <Reveal key={edu.degree} delay={idx * 0.06}>
                    <div className="raycast-card raycast-card-hover rounded-xl p-5 space-y-2">
                      <span className="inline-block px-2 py-0.5 rounded text-[11px] font-mono text-[#56c2ff] bg-[#56c2ff]/10 border border-[#56c2ff]/25">
                        {edu.period}
                      </span>
                      <h3 className="text-base font-semibold text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-[#cdcdcd]">{edu.school}</p>
                      {edu.details && (
                        <p className="text-xs text-[#71717a]">{edu.details}</p>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#f4f4f6]">
                <span className="w-7 h-7 rounded-lg bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                  <Globe className="w-3.5 h-3.5" />
                </span>
                <span>{copy.languagesHeading}</span>
              </div>

              <Reveal delay={0.08}>
                <div className="raycast-card rounded-xl divide-y divide-white/[0.07]">
                  {languages.map((lang) => (
                    <div
                      key={lang.language}
                      className="px-5 py-3.5 flex items-center justify-between"
                    >
                      <span className="text-sm font-medium text-[#f4f4f6]">
                        {lang.language}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-mono text-[#cdcdcd] bg-white/[0.05] border border-white/[0.08]">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
