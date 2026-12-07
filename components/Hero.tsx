"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import myPic from "../src/images/MyImg.png";
import { LayoutTextFlip } from "./ui/layout-text-flip";

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), {
    stiffness: 140,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 140,
    damping: 18,
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/documents/Abdelkader_Ben_Hassan_CV.pdf";
    link.download = "Abdelkader_Ben_Hassan_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const socialLinks = [
    {
      href: "https://www.linkedin.com/in/abdelkader-ben-hassen-bab946202",
      label: "LinkedIn",
      icon: <Linkedin aria-hidden="true" />,
    },
    {
      href: "https://www.instagram.com/gadourbenhssen",
      label: "Instagram",
      icon: <Instagram aria-hidden="true" />,
    },
    {
      href: "https://www.facebook.com/Gadour.BH",
      label: "Facebook",
      icon: <Facebook aria-hidden="true" />,
    },
  ];

  return (
    <section id="home" className="hero-section mx-auto w-full max-w-7xl px-6 py-10 sm:px-10 lg:px-14">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <motion.div
          className="relative z-10 text-center lg:text-left"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-3 py-1.5 text-xs font-medium tracking-wide text-emerald-200 sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_12px_#6ee7b7]" />
            Available for new projects
          </div>

          <p className="mb-3 text-sm font-medium uppercase tracking-[0.24em] text-slate-400 sm:text-base">
            Hello, I&apos;m
          </p>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl xl:text-7xl">
            Abdelkader
            <span className="block bg-gradient-to-r from-emerald-200 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
              Ben Hassan.
            </span>
          </h1>

          <div className="mt-6 flex min-h-12 flex-wrap items-center justify-center gap-x-2 gap-y-1 text-lg font-medium text-slate-300 sm:text-xl lg:justify-start">
            <span>I build</span>
            <LayoutTextFlip
              text=""
              words={[
                "thoughtful websites",
                "full-stack products",
                "digital experiences",
              ]}
            />
          </div>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base lg:mx-0">
            Software engineer and full-stack developer focused on creating
            modern, useful products with a little extra polish.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <button type="button" onClick={scrollToContact} className="hero-primary-button">
              Let&apos;s talk <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </button>
            <button type="button" onClick={handleDownloadCV} className="hero-secondary-button">
              Download CV
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
            <span className="mr-1 text-xs uppercase tracking-[0.18em] text-slate-500">Find me</span>
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="hero-social-link"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </motion.div>

        <div
          className="hero-portrait-scene mx-auto w-full max-w-[25rem]"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          onPointerCancel={resetPointer}
        >
          <motion.div
            className="hero-portrait-card"
            style={reduceMotion ? undefined : { rotateX, rotateY }}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              ease: "easeOut",
              delay: reduceMotion ? 0 : 0.12,
            }}
          >
            <div className="hero-portrait-glow" />
            <div className="hero-portrait-image">
              <Image
                src={myPic}
                alt="Abdelkader Ben Hassan"
                className="h-full w-full object-cover object-center"
                priority
                sizes="(max-width: 768px) 80vw, 400px"
              />
            </div>
            <div className="hero-portrait-caption">
              <span className="block text-xs uppercase tracking-[0.2em] text-slate-400">Based in Tunisia</span>
              <span className="mt-1 block text-sm font-medium text-white">Building for the web</span>
            </div>
            <div className="hero-portrait-index" aria-hidden="true">01 / 05</div>
          </motion.div>
          {!reduceMotion && (
            <motion.div
              className="hero-orbit-dot"
              aria-hidden="true"
              animate={{ y: [0, -12, 0], x: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <ArrowDown className="h-4 w-4" />
        <span>Explore</span>
      </div>
    </section>
  );
};

export default Hero;
