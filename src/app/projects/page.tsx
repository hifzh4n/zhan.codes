"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, CheckSquare } from "lucide-react";
import Image from "next/image";

export default function Projects() {
  const projects = [
    { id: "01", title: "Sudoku Game", desc: "Interactive Sudoku puzzle game built using Flutter.", url: "https://hifzh4n.github.io/sudokugame/", img: "sudoku.png", color: "bg-yellow-100" },
    { id: "02", title: "Document Converter", desc: "A fast, clean file conversion tool running in the browser.", url: "https://hifzh4n.github.io/document-converter/", img: "converter.png", color: "bg-green-100" },
    { id: "03", title: "Organisation Website", desc: "Official landing page for Permata UTeM.", url: "https://permatautem.vercel.app/", img: "org.png", color: "bg-blue-100" },
    { id: "04", title: "Online Store", desc: "E-commerce platform with elegant minimal listings.", url: "https://prime.tauhusoya.me/", img: "store.png", color: "bg-red-100" },
    { id: "05", title: "Wedding Moments", desc: "A beautiful wedding capture and RSVP application.", url: "https://hifzh4n.github.io/wedding/", img: "wedding.png", color: "bg-purple-100" },
    { id: "06", title: "Currency Converter", desc: "Real-time exchange rates and currency calculations.", url: "https://hifzh4n.github.io/currency-converter/", img: "currency.png", color: "bg-teal-100" },
    { id: "07", title: "Simple Portfolio", desc: "A minimal, clean developer portfolio site.", url: "https://hifzh4n.github.io/portfolio/", img: "portfolio.png", color: "bg-orange-100" }
  ];

  return (
    <div className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-20">
          <Badge variant="outline" className="text-lg font-black px-4 py-2 mb-8 bg-black text-white rounded-none border-0 shadow-[4px_4px_0_0_#eab308]">
            // All Projects
          </Badge>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-10 leading-[0.9]">
            Websites <br className="hidden md:block"/>
            <span className="bg-yellow-400 px-4 inline-block outline outline-4 outline-black shadow-[8px_8px_0_0_#000] mt-4">&amp; Web Apps.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-800 font-bold max-w-3xl mx-auto leading-relaxed border-l-4 border-black pl-6 border-b-4 pb-6 bg-white p-6 shadow-[8px_8px_0_0_#000]">
            Websites, interfaces, and small web apps I've designed and built—hand-coded, responsive, and clear in scope.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((proj) => (
            <a href={proj.url} target="_blank" rel="noopener noreferrer" key={proj.id} className="block group border-4 border-black bg-white rounded-none overflow-hidden shadow-[8px_8px_0_0_#000] hover:shadow-[16px_16px_0_0_#000] hover:-translate-y-2 hover:-translate-x-2 transition-all duration-300">
              <Card className="rounded-none border-0 shadow-none h-full flex flex-col">
                <CardHeader className="flex flex-row items-center justify-between pb-3 border-b-4 border-black bg-white">
                  <div className="font-mono font-black text-black bg-yellow-300 px-2 py-1 border-2 border-black shadow-[2px_2px_0_0_#000]">
                    // Project {proj.id}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-black text-black bg-green-400 px-3 py-1 border-2 border-black shadow-[2px_2px_0_0_#000] uppercase">
                    <CheckSquare className="w-5 h-5 stroke-[3px]" /> Live
                  </div>
                </CardHeader>
                <div className={`aspect-[4/3] flex items-center justify-center border-b-4 border-black relative overflow-hidden ${proj.color} p-6 md:p-8 group-hover:bg-gray-200 transition-colors`}>
                    <div className="absolute inset-0 bg-transparent" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "16px 16px" }}></div>
                    <div className="w-full h-full bg-white border-4 border-black shadow-[8px_8px_0_0_#000] z-10 relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                      <Image src={`/assets/${proj.img}`} alt={proj.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top" />
                    </div>
                </div>
                <CardContent className="p-8 bg-white flex-grow">
                  <CardTitle className="text-3xl font-black mb-3 flex items-center justify-between uppercase">
                    {proj.title}
                    <ArrowUpRight className="w-8 h-8 text-black stroke-[3px] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </CardTitle>
                  <CardDescription className="text-lg font-bold text-gray-700 leading-relaxed">
                    {proj.desc}
                  </CardDescription>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
