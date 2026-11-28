import React from 'react';
import { motion } from 'motion/react';
import { Container } from './Container';
import { EASE_SMOOTH, staggerContainer, wordRevealItem } from '../../animations/variants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SectionProps {
  id?: string;
  chapterNumber?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  headerClassName?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  as?: 'section' | 'div';
}

export function Section({
  id,
  chapterNumber,
  eyebrow,
  title,
  subtitle,
  children,
  className = '',
  headerClassName = '',
  align = 'left',
  theme = 'light',
  as: Component = 'section',
}: SectionProps) {
  const reducedMotion = useReducedMotion();
  const isCenter = align === 'center';
  const alignClasses = isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';
  const isDark = theme === 'dark';

  const headingWords = title ? title.split(' ') : [];

  return (
    <Component id={id} className={`relative py-20 sm:py-28 ${className}`}>
      {/* Subtle top spatial hairline divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
      />

      <Container>
        {(eyebrow || title || subtitle) && (
          <div className={`mb-12 sm:mb-16 ${alignClasses} ${headerClassName}`}>
            {(chapterNumber || eyebrow) && (
              <div className={`mb-4 overflow-hidden ${isCenter ? 'flex justify-center' : ''}`}>
                <motion.div
                  initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
                  whileInView={{ y: '0%', opacity: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, ease: EASE_SMOOTH }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1769AA]/12 border border-[#5BB4F5]/25 backdrop-blur-md"
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isDark ? 'bg-[#F36B21] shadow-[0_0_8px_#F36B21]' : 'bg-[#5BB4F5] shadow-[0_0_8px_#5BB4F5]'
                    }`}
                  />
                  <p className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[#EAF4FB]">
                    {chapterNumber ? (
                      <span className={isDark ? 'text-[#F36B21]' : 'text-[#5BB4F5]'}>
                        {chapterNumber} //{' '}
                      </span>
                    ) : null}
                    <span>{eyebrow}</span>
                  </p>
                </motion.div>
              </div>
            )}

            {title && (
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.6rem] font-bold tracking-tight text-white leading-[1.14]">
                {reducedMotion ? (
                  title
                ) : (
                  <motion.span
                    variants={staggerContainer(0.05, 0.04)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="inline"
                  >
                    {headingWords.map((word, idx) => (
                      <span
                        key={`${word}-${idx}`}
                        className="inline-block overflow-hidden align-bottom pb-[0.06em]"
                      >
                        <motion.span variants={wordRevealItem} className="inline-block">
                          {word}
                        </motion.span>
                        {idx < headingWords.length - 1 ? '\u00A0' : ''}
                      </span>
                    ))}
                  </motion.span>
                )}
              </h2>
            )}

            {subtitle && (
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: 0.15, ease: EASE_SMOOTH }}
                className={`mt-4 text-base sm:text-lg leading-relaxed ${
                  isDark ? 'text-[#EAF4FB]/80' : 'text-[#9CA3AF]'
                }`}
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        )}
        {children}
      </Container>
    </Component>
  );
}