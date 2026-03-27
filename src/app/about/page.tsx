"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export default function About() {
  return (
    <div className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Badge variant="outline" className="text-lg font-black px-4 py-2 mb-8 bg-black text-white rounded-none border-0 shadow-[4px_4px_0_0_#eab308]">
          // About Me
        </Badge>
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-10 leading-[0.9]">
          A designer who <br className="hidden md:block"/>
          <span className="bg-yellow-400 px-4 inline-block outline outline-4 outline-black shadow-[8px_8px_0_0_#000] mt-4">actually codes.</span>
        </h1>
        
        <div className="border-4 border-black bg-white p-8 md:p-12 shadow-[12px_12px_0_0_#000] mb-16">
          <p className="text-2xl font-bold text-gray-800 leading-relaxed mb-8">
            I design and build websites from scratch — no templates, no page builders. Fast, clean, and built to last.
          </p>
          <p className="text-xl font-medium leading-relaxed mb-6">
            Hand-coding websites in Malaysia since 2021 — <span className="bg-yellow-200 px-1 font-black uppercase text-black">Figma in one tab, Cursor in the other.</span>
          </p>
          <p className="text-xl font-medium leading-relaxed mb-6">
            I'm Zhan — a web designer in Malaysia. You might know me online as Zhan.codes. I love both design and code, and I build custom sites that feel polished and load fast. 
          </p>
          <p className="text-xl font-medium leading-relaxed mb-6">
            10+ projects shipped since 2021 — working with brands across F&B, services, creative, and more. I'm strongest with HTML, CSS, JavaScript, Tailwind, and Figma.
          </p>
          <p className="text-xl font-medium leading-relaxed">
            I prefer clear communication, realistic scope, and polished results. Whether it's a landing page, portfolio, or brand site, I want the final product to feel intentional and easy to use.
          </p>
        </div>

        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-10">
          How I usually work.
        </h2>
        <div className="flex flex-col gap-8">
          <div className="border-4 border-black bg-white p-8 shadow-[8px_8px_0_0_#000] hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#000] transition-all flex md:items-center flex-col md:flex-row gap-8">
            <div className="w-16 h-16 shrink-0 bg-yellow-400 text-black border-4 border-black flex items-center justify-center font-black text-3xl shadow-[4px_4px_0_0_#000]">1</div>
            <div>
              <h3 className="text-2xl font-black uppercase mb-2 text-black border-b-4 border-black inline-block pb-1">Understand the goal</h3>
              <p className="font-bold text-gray-800 text-lg leading-relaxed mt-4">We start with a short brief. I'll ask about your goals, your audience, and 3 websites you like. That's usually enough to lock the direction.</p>
            </div>
          </div>
          
          <div className="border-4 border-black bg-white p-8 shadow-[8px_8px_0_0_#000] hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#000] transition-all flex md:items-center flex-col md:flex-row gap-8">
            <div className="w-16 h-16 shrink-0 bg-yellow-400 text-black border-4 border-black flex items-center justify-center font-black text-3xl shadow-[4px_4px_0_0_#000]">2</div>
            <div>
              <h3 className="text-2xl font-black uppercase mb-2 text-black border-b-4 border-black inline-block pb-1">Design and build</h3>
              <p className="font-bold text-gray-800 text-lg leading-relaxed mt-4">I design the layout in Figma, then hand-code it with HTML/CSS/JS (Tailwind). You'll see progress early, not at the end.</p>
            </div>
          </div>
          
          <div className="border-4 border-black bg-white p-8 shadow-[8px_8px_0_0_#000] hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#000] transition-all flex md:items-center flex-col md:flex-row gap-8">
            <div className="w-16 h-16 shrink-0 bg-yellow-400 text-black border-4 border-black flex items-center justify-center font-black text-3xl shadow-[4px_4px_0_0_#000]">3</div>
            <div>
              <h3 className="text-2xl font-black uppercase mb-2 text-black border-b-4 border-black inline-block pb-1">Refine and launch</h3>
              <p className="font-bold text-gray-800 text-lg leading-relaxed mt-4">We polish copy, spacing, and mobile details, then I help you launch with confidence. If something feels "off", we fix it before it ships.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
