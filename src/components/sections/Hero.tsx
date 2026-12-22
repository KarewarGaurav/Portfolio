"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -65]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);
  return (
    <section ref={sectionRef} id="hero" className="flex min-h-[85vh] flex-col justify-center pt-36 pb-20">
      <motion.div style={reduceMotion ? undefined : { y, opacity }}>
        <p className="studio-eyebrow"><span className="studio-dot" /> AI FULL STACK DEVELOPER</p>
        <h1 className="hero-depth mt-7 text-5xl font-semibold tracking-[-0.05em] text-white sm:text-7xl">Hi, I’m Gaurav Karewar.</h1>
        <p className="mt-4 max-w-4xl text-3xl font-medium leading-[1.15] tracking-[-0.04em] text-zinc-400 sm:text-5xl">I build AI systems and applications that make work simpler.</p>
        <p className="mt-7 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">From AI agents and n8n automation to full-stack products, I turn ideas into practical tools people can use.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="studio-primary">See my work <ArrowDownRight size={17} /></a>
          <a href="/Resume%20AI.pdf" target="_blank" rel="noreferrer" className="studio-secondary">Resume <ArrowUpRight size={17} /></a>
          <a href="#contact" className="studio-secondary">Get in touch <ArrowDownRight size={17} /></a>
        </div>
        <div className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/10 pt-6">
          <div><p className="text-2xl font-semibold text-white">17</p><p className="mt-1 text-xs text-zinc-400">automation workflows built</p></div>
          <div><p className="text-2xl font-semibold text-white">≤ 10 min</p><p className="mt-1 text-xs text-zinc-400">car-launch data collection</p></div>
        </div>
      </motion.div>
    </section>
  );
}
