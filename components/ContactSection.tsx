'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import { GlowingEffect } from './ui/glowing-effect';

interface ContactItem {
  label: string;
  value: string;
  href: string;
  icon: React.ReactNode;
  accentColor: string;
}

const contactLinks: ContactItem[] = [
  {
    label: 'Email',
    value: 'kothakotadileepkumar5@gmail.com',
    href: 'mailto:kothakotadileepkumar5@gmail.com',
    icon: <FaEnvelope className="h-5 w-5" />,
    accentColor: '#9875FF',
  },
  {
    label: 'GitHub',
    value: 'Dileep0610',
    href: 'https://github.com/Dileep0610',
    icon: <FaGithub className="h-5 w-5" />,
    accentColor: '#C3B5DC',
  },
  {
    label: 'LinkedIn',
    value: 'dileep0610',
    href: 'https://www.linkedin.com/in/dileep0610/',
    icon: <FaLinkedin className="h-5 w-5" />,
    accentColor: '#657BFF',
  },
];

interface ContactCardProps {
  link: ContactItem;
  index: number;
  canTilt: boolean;
}

const ContactCard = ({ link, index, canTilt }: ContactCardProps) => {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg']);

  const enableInteractive3D = canTilt && !shouldReduceMotion;

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!cardRef.current || !enableInteractive3D) return;

      const rect = cardRef.current.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      mouseX.set(clientX / rect.width - 0.5);
      mouseY.set(clientY / rect.height - 0.5);
      setSpotlightPos({ x: clientX, y: clientY });
    },
    [mouseX, mouseY, enableInteractive3D]
  );

  const handleMouseEnter = () => {
    if (enableInteractive3D) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="w-full h-full min-w-0" style={{ perspective: 1100 }}>
      <motion.a
        ref={cardRef}
        href={link.href}
        target={link.label === 'Email' ? undefined : '_blank'}
        rel={link.label === 'Email' ? undefined : 'noopener noreferrer'}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={enableInteractive3D ? { y: -6 } : undefined}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ delay: index * 0.1, duration: 0.45, ease: 'easeOut' }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: enableInteractive3D ? rotateX : 0,
          rotateY: enableInteractive3D ? rotateY : 0,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
        className="group relative flex flex-col w-full h-full min-w-0 rounded-2xl p-[1px] bg-gradient-to-br from-[#9875FF]/30 via-[#393344]/80 to-[#657BFF]/30 hover:from-[#9875FF]/70 hover:via-[#657BFF]/45 hover:to-[#9875FF]/70 transition-all duration-300 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.85)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.9),0_0_28px_rgba(152,117,255,0.22)] outline-none focus-visible:ring-2 focus-visible:ring-[#9875FF] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        {/* Soft ambient glow behind hovered card */}
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-[#9875FF]/20 via-[#657BFF]/15 to-[#9875FF]/20 blur-xl transition-opacity duration-500 pointer-events-none ${
            isHovered ? 'opacity-80' : 'opacity-0'
          }`}
        />

        {/* Floating 3D Glass Card Inner Surface */}
        <div
          className="relative flex-1 flex flex-col items-center justify-center text-center gap-3 p-5 sm:p-6 rounded-[15px] bg-[#09090b]/95 backdrop-blur-xl overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Cursor-following specular light reflection */}
          {isHovered && enableInteractive3D && (
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                background: `radial-gradient(240px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(152, 117, 255, 0.14), rgba(101, 123, 255, 0.05) 45%, transparent 72%)`,
              }}
            />
          )}

          {/* Top glass edge reflection */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

          {/* Elevated Icon Container */}
          <div
            className="relative flex items-center justify-center my-1"
            style={{ transform: enableInteractive3D ? 'translateZ(42px)' : undefined }}
          >
            <div className="absolute w-12 h-12 rounded-full bg-[#9875FF]/15 blur-md group-hover:bg-[#9875FF]/35 group-hover:scale-125 transition-all duration-300 pointer-events-none" />
            <div className="relative z-10 w-12 h-12 rounded-xl bg-black/90 border border-[#393344] group-hover:border-[#9875FF]/60 flex items-center justify-center text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] group-hover:scale-110 transition-all duration-300">
              <span
                className="transition-colors duration-300"
                style={{ color: isHovered ? link.accentColor : '#FFFFFF' }}
              >
                {link.icon}
              </span>
            </div>
          </div>

          {/* Label & Value */}
          <div
            className="relative z-10 w-full min-w-0 flex flex-col items-center gap-1"
            style={{ transform: enableInteractive3D ? 'translateZ(26px)' : undefined }}
          >
            <span className="text-xs font-semibold text-[#C3B5DC] uppercase tracking-[0.14em]">
              {link.label}
            </span>
            <span className="text-sm sm:text-[15px] md:text-xs lg:text-sm font-medium text-white/90 group-hover:text-white transition-colors duration-300 break-all sm:break-words leading-snug">
              {link.value}
            </span>
          </div>
        </div>
      </motion.a>
    </div>
  );
};

const ContactSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const [panelHovered, setPanelHovered] = useState(false);
  const [panelSpotlight, setPanelSpotlight] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateTiltCapability = () => setCanTilt(mediaQuery.matches);
    updateTiltCapability();

    mediaQuery.addEventListener('change', updateTiltCapability);
    return () => mediaQuery.removeEventListener('change', updateTiltCapability);
  }, []);

  const handlePanelMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!panelRef.current || !canTilt || shouldReduceMotion) return;
      const rect = panelRef.current.getBoundingClientRect();
      setPanelSpotlight({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    },
    [canTilt, shouldReduceMotion]
  );

  return (
    <section id="contact" className="relative py-16 md:py-24 overflow-x-clip">
      {/* Subtle purple ambient lighting behind contact section (preserves flowing background) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center z-0"
      >
        <div className="w-[min(90vw,46rem)] h-72 rounded-full bg-gradient-to-r from-[#9875FF]/15 via-[#657BFF]/12 to-[#9875FF]/15 blur-[110px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-12">
        {/* Section Heading */}
        <div className="flex flex-col gap-2 mb-10 md:mb-12 text-center">
          <h2 className="text-4xl md:text-6xl font-heading font-bold gradient-text">
            Get In Touch
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#C3B5DC] font-medium max-w-2xl mx-auto">
            Open to internships, full-time roles, and collaborations. Let&apos;s build something impactful.
          </p>
        </div>

        {/* Elevated Main 3D Black Glass Panel with Interactive Lighting */}
        <motion.div
          ref={panelRef}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onMouseMove={handlePanelMouseMove}
          onMouseEnter={() => canTilt && !shouldReduceMotion && setPanelHovered(true)}
          onMouseLeave={() => setPanelHovered(false)}
          className="group/panel relative rounded-3xl p-[1px] bg-gradient-to-br from-[#9875FF]/40 via-[#393344]/80 to-[#657BFF]/35 hover:from-[#9875FF]/65 hover:via-[#657BFF]/45 hover:to-[#9875FF]/65 transition-all duration-500 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.95),0_0_50px_-10px_rgba(152,117,255,0.28)] hover:shadow-[0_28px_80px_-15px_rgba(0,0,0,0.95),0_0_65px_-8px_rgba(152,117,255,0.4)]"
        >
          {/* Reactive Perimeter Border Lighting */}
          <GlowingEffect
            spread={45}
            glow={true}
            disabled={Boolean(shouldReduceMotion)}
            proximity={80}
            inactiveZone={0.01}
            borderWidth={1.5}
          />

          {/* Main Translucent Black Glass Container */}
          <div className="relative rounded-[23px] bg-black/90 backdrop-blur-2xl p-5 sm:p-8 md:p-12 overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.14)]">
            {/* Cursor-following spotlight lighting on the black card surface */}
            {panelHovered && canTilt && !shouldReduceMotion && (
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                style={{
                  background: `radial-gradient(480px circle at ${panelSpotlight.x}px ${panelSpotlight.y}px, rgba(152, 117, 255, 0.12), rgba(101, 123, 255, 0.05) 45%, transparent 72%)`,
                }}
              />
            )}

            {/* Top specular rim lighting */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#C3B5DC]/50 to-transparent pointer-events-none" />
            {/* Bottom subtle violet edge rim light */}
            <div className="absolute inset-x-12 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#9875FF]/35 to-transparent pointer-events-none" />

            {/* Location Pill */}
            <div className="relative z-10 flex justify-center mb-8 md:mb-10">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/85 border border-[#393344] backdrop-blur-md text-[#C3B5DC] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] text-xs sm:text-sm">
                <FaMapMarkerAlt className="text-[#9875FF] flex-shrink-0" />
                <span className="font-medium text-white/90">Srikakulam, Andhra Pradesh, India</span>
              </div>
            </div>

            {/* 3 Floating Contact Cards */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 lg:gap-6 mb-9 md:mb-11">
              {contactLinks.map((link, index) => (
                <ContactCard
                  key={link.label}
                  link={link}
                  index={index}
                  canTilt={canTilt}
                />
              ))}
            </div>

            {/* Primary CTA: Send a Message (WhatsApp) */}
            <div className="relative z-10 flex justify-center">
              <a
                href="https://wa.me/917993798232"
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn relative inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full font-heading font-semibold text-sm sm:text-base text-[#111116] bg-gradient-to-r from-[#FFFFFF] via-[#ECE5FF] to-[#CEBEFF] border border-white/60 shadow-[0_10px_28px_-6px_rgba(152,117,255,0.45),inset_0_1px_1px_rgba(255,255,255,0.9)] hover:shadow-[0_16px_38px_-4px_rgba(152,117,255,0.65),0_0_24px_rgba(195,181,220,0.4)] hover:-translate-y-0.5 hover:scale-[1.03] active:translate-y-0 active:scale-[0.98] transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#9875FF] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <FaWhatsapp className="w-5 h-5 text-[#111116] transition-transform duration-300 group-hover/btn:scale-110 group-hover/btn:-rotate-6" />
                <span>Send a Message</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
