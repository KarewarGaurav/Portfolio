"use client";
import { motion } from "framer-motion";
export default function About() {
 return <section id="about" className="py-20"><motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="grid gap-8 border-t border-white/10 pt-10 md:grid-cols-[.7fr_1.3fr]"><div><p className="studio-eyebrow">01 / THE APPROACH</p><h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Built for the<br />real world.</h2></div><div className="space-y-5 text-lg leading-relaxed text-zinc-400"><p>I’m Gaurav, an AI full-stack developer who enjoys turning complex processes into useful, reliable systems.</p><p>From n8n workflows and RAG assistants to React applications and APIs, I connect the pieces that help teams spend less time on repetitive work and more time moving forward.</p></div></motion.div></section>;
}
