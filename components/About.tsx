"use client";

import Image from "next/image";
import { ArrowDownToLine, MapPin, Sparkles } from "lucide-react";
import MyPic from "../src/images/MyImg.png";

const highlights = [
  ["01", "Thoughtful interfaces"],
  ["02", "Reliable engineering"],
  ["03", "Human-first products"],
];

const About = () => {
  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/documents/Abdelkader_Ben_Hassan_CV.pdf";
    link.download = "Abdelkader_Ben_Hassan_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="w-full overflow-hidden px-6 py-10 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center sm:mb-10">
          <p className="section-kicker">A little about me</p>
          <h2 className="section-heading">Curious by nature. Builder by choice.</h2>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-[22rem]">
            <div className="absolute -inset-3 -rotate-3 rounded-[2rem] border border-emerald-200/10 bg-emerald-300/[0.03]" />
            <div className="about-image-frame aspect-[0.88]">
              <Image
                src={MyPic}
                alt="Abdelkader Ben Hassan"
                className="h-full w-full object-cover object-top"
                sizes="(max-width: 1024px) 80vw, 350px"
                placeholder="blur"
              />
              <div className="absolute bottom-5 left-5 z-10 flex items-center gap-2 text-sm text-white">
                <MapPin aria-hidden="true" className="h-4 w-4 text-emerald-200" />
                Tunisia · Working worldwide
              </div>
            </div>
            <div className="about-stat-card absolute -bottom-5 -right-4 z-10 px-4 py-3 sm:-right-8">
              <span className="block text-lg font-semibold text-emerald-100">01 — 04</span>
              <span className="mt-0.5 block text-[0.65rem] uppercase tracking-[0.16em] text-slate-400">
                My approach
              </span>
            </div>
          </div>

          <div className="pt-2 lg:pt-0">
            <div className="mb-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-emerald-200">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              The person behind the pixels
            </div>
            <h3 className="max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl">
              I turn complex ideas into useful, polished digital experiences.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              I&apos;m a software engineer and full-stack developer who cares
              about the details as much as the big picture. I enjoy taking a
              product from its first sketch to a fast, reliable experience
              people love using.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              My work spans modern frontend, backend systems, and thoughtful
              interface design. I bring curiosity, clear communication, and a
              practical problem-solving mindset to every collaboration.
            </p>

            <div className="mt-6 grid gap-2 sm:grid-cols-3">
              {highlights.map(([number, text]) => (
                <div
                  key={number}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-3"
                >
                  <span className="block text-[0.65rem] font-semibold tracking-[0.14em] text-emerald-200">
                    {number}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-slate-200">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            <button type="button" onClick={handleDownloadCV} className="hero-primary-button mt-6">
              <ArrowDownToLine aria-hidden="true" className="h-4 w-4" />
              Download my CV
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
