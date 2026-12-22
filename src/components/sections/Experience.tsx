"use client";
import { motion } from "framer-motion";

const experiences = [
  { role: "AI Full Stack Developer", company: "Aviansoft Pvt. Ltd.", period: "September 2026 – Present", points: ["Built 17 n8n workflows with AI integrations for CarOnPhone research and data entry.", "Reduced new car-launch data collection from about half a day to at most 10 minutes per launch.", "Automated launch detection, new variant discovery, and extraction of specifications, features, safety, prices, and colours.", "Built a competitor launch watcher that runs every two hours, a brand price update workflow, Gemini content workflows, and admin webhooks for offers, sales, and service costs."] },
  { role: "Software Developer", company: "Bettercode Technologies Pvt Ltd", period: "June 2025 – July 2026", points: ["Built React applications and backend services using Node.js and Python.", "Integrated REST APIs and built AI features and automation workflows.", "Deployed applications using Vercel and Render, with GitHub Actions for CI/CD."] }
];

export default function Experience() {
 return <section id="experience" className="py-20"><motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><p className="studio-eyebrow">03 / THE JOURNEY</p><h2 className="mt-4 mb-10 text-3xl font-semibold tracking-tight md:text-4xl">Experience that ships.</h2><div className="space-y-4">{experiences.map((exp) => <article key={exp.company} className="studio-panel grid gap-6 p-7 md:grid-cols-[1fr_1.2fr] md:p-9"><div>{exp.company === "Aviansoft Pvt. Ltd." && <img src="/aviansoft-logo.jpg" alt="Aviansoft logo" className="mb-5 h-14 w-14 rounded-xl border border-white/10 object-cover" />}{exp.company === "Bettercode Technologies Pvt Ltd" && <div aria-label="Bettercode logo" className="mb-5 inline-flex items-center rounded-xl border border-white/10 bg-zinc-900/50 px-3 py-2 text-lg font-bold italic tracking-tight"><span className="text-[#789e82]">a-bettercode</span><span className="not-italic text-[#fca311]">&gt;&gt;</span></div>}<p className="text-xs uppercase tracking-widest text-cyan-300">{exp.period}</p><h3 className="mt-4 text-2xl font-semibold">{exp.role}</h3><p className="mt-2 text-zinc-400">{exp.company}</p></div><ul className="space-y-3 text-sm leading-relaxed text-zinc-400">{exp.points.map(point => <li key={point} className="flex gap-3"><span className="text-cyan-300">↗</span>{point}</li>)}</ul></article>)}</div></motion.div></section>;
}


