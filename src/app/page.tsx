"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="pt-20 pb-20 md:pt-28 md:pb-32 px-6 max-w-6xl mx-auto flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <div className="border-4 border-black bg-white px-4 py-2 font-black uppercase tracking-widest text-black mb-6 shadow-[4px_4px_0_0_#000]">
            Web Designer Malaysia
          </div>
          <h1 className="text-5xl md:text-8xl md:max-w-4xl font-black tracking-tighter leading-[1] mb-8 uppercase">
            &lt;Design & Code&gt;
            <br />
            <span className="bg-black text-white px-6 py-2 inline-block -skew-x-2 mt-4 shadow-[8px_8px_0_0_#eab308]">That Speaks for Itself</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-800 border-l-4 border-black pl-6 max-w-3xl mx-auto leading-relaxed mb-10 font-medium text-left bg-white/80 p-6 shadow-[8px_8px_0_0_#000]">
            Freelance web designer and front-end developer{" "}
            <span className="text-black bg-yellow-300 font-bold px-1">based in Malaysia</span>. I work
            with clients across the country—custom websites, responsive interfaces,
            and small web apps, all hand-coded from scratch with no page builders.
            Browse my{" "}
            <span className="font-bold border-b-4 border-black text-black">
              hand-coded web design projects
            </span>
            , see{" "}
            <span className="font-bold border-b-4 border-black text-black">
              client websites in Malaysia
            </span>
            , or{" "}
            <span className="font-bold border-b-4 border-black text-black">
              read more about me
            </span>
            . From idea to launch, I turn your brief into fast, accessible sites.
            Ready to start?
          </p>
          <a 
            href="https://wa.me/60142061387" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center justify-center bg-black hover:bg-gray-800 text-white rounded-none border-4 border-black px-10 py-8 text-xl font-black uppercase tracking-wider shadow-[8px_8px_0_0_#eab308] active:translate-x-[4px] active:translate-y-[4px] active:shadow-[4px_4px_0_0_#eab308] transition-all">
            Let's build your website
          </a>
        </motion.div>
      </section>

      {/* Carousel / Marquee */}
      <section className="overflow-hidden w-full py-10 md:py-16 bg-white border-y-4 border-black">
        <div className="flex flex-col gap-6 md:gap-8 whitespace-nowrap overflow-hidden relative">
          <div
            className="flex w-max animate-[marquee_50s_linear_infinite] hover:[animation-play-state:paused]"
          >
            {[...Array.from({ length: 15 }, (_, i) => i + 1), ...Array.from({ length: 15 }, (_, i) => i + 1)].map((i, index) => (
              <div
                key={`row1-${index}`}
                className="mr-6 md:mr-8 w-[280px] h-[180px] md:w-[400px] md:h-[260px] bg-white rounded-none flex-shrink-0 border-4 border-black shadow-[8px_8px_0_0_#000] overflow-hidden relative group"
              >
                <div className="absolute inset-0 bg-gray-200" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "16px 16px" }}></div>
                <Image src={`/assets/${i}.webp`} alt={`Project View ${i}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover relative z-10 group-hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
          <div
            className="flex w-max animate-[marqueeReverse_50s_linear_infinite] hover:[animation-play-state:paused]"
          >
            {[...Array.from({ length: 15 }, (_, i) => i + 16), ...Array.from({ length: 15 }, (_, i) => i + 16)].map((i, index) => (
              <div
                key={`row2-${index}`}
                className="mr-6 md:mr-8 w-[280px] h-[180px] md:w-[400px] md:h-[260px] bg-white rounded-none flex-shrink-0 border-4 border-black shadow-[8px_8px_0_0_#000] overflow-hidden relative group"
              >
                <div className="absolute inset-0 bg-yellow-200"></div>
                <Image src={`/assets/${i}.webp`} alt={`Design Sample ${i}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover relative z-10 group-hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="about" className="py-24 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
          WHAT I BRING TO <br className="hidden md:block"/> THE TABLE
        </h2>
        <p className="text-lg md:text-xl text-gray-800 font-bold leading-relaxed mb-16 max-w-3xl mx-auto">
          Clear project scope, quality hand-coded work, and delivery you can count on—no shortcuts. I offer custom web solutions tailored to your goals in Malaysia. Here's how I can help—choose a track below.
        </p>

        <div className="grid md:grid-cols-2 gap-8 text-left">
          <div className="border-4 border-black bg-white p-8 shadow-[8px_8px_0_0_#000] hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#000] transition-all">
            <h3 className="text-black text-2xl font-black mb-4 uppercase inline-block border-b-4 border-black">
              1. Front-end Dev
            </h3>
            <p className="mt-4 font-bold text-gray-800 leading-relaxed">
              I write semantic, accessible HTML, modern CSS (Tailwind), and
              interactive JavaScript (React/Next.js). Focusing on performance and
              smooth animations using tools like Framer Motion for a premium
              feel.
            </p>
          </div>
          <div className="border-4 border-black bg-white p-8 shadow-[8px_8px_0_0_#000] hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#000] transition-all">
            <h3 className="text-black text-2xl font-black mb-4 uppercase inline-block border-b-4 border-black">
              2. UI/UX Design
            </h3>
            <p className="mt-4 font-bold text-gray-800 leading-relaxed">
              A clean, intuitive interface is vital. I design minimal, high-contrast,
              and conversion-optimized layouts that help businesses communicate their
              value effectively without visual clutter.
            </p>
          </div>
        </div>
      </section>

      {/* Why My Work The Best Section */}
      <section className="py-24 px-6 max-w-6xl mx-auto border-t-8 border-black">
        <div className="text-center mb-16">
          <Badge variant="outline" className="text-lg font-black px-4 py-2 mb-6 bg-black text-white rounded-none border-0 shadow-[4px_4px_0_0_#eab308]">
            // The Difference
          </Badge>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6">
            Why my work <br className="md:hidden" /> <span className="bg-yellow-400 px-4 inline-block -skew-y-2 border-4 border-black mt-4 shadow-[8px_8px_0_0_#000]">is the best.</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="border-4 border-black bg-white p-8 shadow-[8px_8px_0_0_#000] hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#000] transition-all flex flex-col items-start text-left">
            <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-black text-2xl mb-6 shadow-[4px_4px_0_0_#eab308]">1</div>
            <h3 className="text-2xl font-black uppercase mb-4">Fast & Optimized</h3>
            <p className="font-bold text-gray-800 leading-relaxed">No bloated code. Everything is optimized for maximum performance and lightning-fast loading speeds on all devices so your users never wait.</p>
          </div>
          <div className="border-4 border-black bg-white p-8 shadow-[8px_8px_0_0_#000] hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#000] transition-all flex flex-col items-start text-left">
            <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-black text-2xl mb-6 shadow-[4px_4px_0_0_#eab308]">2</div>
            <h3 className="text-2xl font-black uppercase mb-4">Pixel Perfect</h3>
            <p className="font-bold text-gray-800 leading-relaxed">I meticulously implement designs down to the last pixel, ensuring your website looks identically perfect as the mockup regardless of screen size.</p>
          </div>
          <div className="border-4 border-black bg-white p-8 shadow-[8px_8px_0_0_#000] hover:-translate-y-2 hover:shadow-[12px_12px_0_0_#000] transition-all flex flex-col items-start text-left">
            <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-black text-2xl mb-6 shadow-[4px_4px_0_0_#eab308]">3</div>
            <h3 className="text-2xl font-black uppercase mb-4">SEO Ready</h3>
            <p className="font-bold text-gray-800 leading-relaxed">Semantic HTML and best SEO practices are baked into every page right from the start to help you rank higher on search engines naturally.</p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-yellow-100 border-y-8 border-black">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <Badge variant="outline" className="text-lg font-black px-4 py-2 mb-6 bg-black text-white rounded-none border-0 shadow-[4px_4px_0_0_#fff]">
              // Selected Work
            </Badge>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
              Featured Projects.
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            {[
              { id: "01", title: "Sudoku Game", desc: "Interactive Sudoku puzzle game built using Flutter.", url: "https://hifzh4n.github.io/sudokugame/", img: "sudoku.png" },
              { id: "02", title: "Document Converter", desc: "A fast, clean file conversion tool running in the browser.", url: "https://hifzh4n.github.io/document-converter/", img: "converter.png" },
              { id: "03", title: "Organisation Website", desc: "Official landing page for Permata UTeM.", url: "https://permatautem.vercel.app/", img: "org.png" },
              { id: "04", title: "Online Store", desc: "E-commerce platform with elegant minimal listings.", url: "https://prime.tauhusoya.me/", img: "store.png" },
            ].map((proj) => (
              <a href={proj.url} target="_blank" rel="noopener noreferrer" key={proj.id} className="block group border-4 border-black bg-white rounded-none overflow-hidden shadow-[8px_8px_0_0_#000] hover:shadow-[16px_16px_0_0_#000] hover:-translate-y-2 hover:-translate-x-2 transition-all duration-300">
                <Card className="rounded-none border-0 shadow-none">
                  <CardHeader className="flex flex-row items-center justify-between pb-3 border-b-4 border-black bg-white">
                    <div className="font-mono font-black text-black bg-yellow-300 px-2 py-1 border-2 border-black shadow-[2px_2px_0_0_#000]">
                      // Project {proj.id}
                    </div>
                    <div className="flex items-center gap-2 text-sm font-black text-black bg-green-400 px-3 py-1 border-2 border-black shadow-[2px_2px_0_0_#000] uppercase">
                      <CheckSquare className="w-5 h-5 stroke-[3px]" /> Live
                    </div>
                  </CardHeader>
                  <div className="aspect-[4/3] bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors border-b-4 border-black relative overflow-hidden p-6 md:p-8">
                      <div className="w-full h-full bg-white border-4 border-black shadow-[8px_8px_0_0_#000] relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                          <Image src={`/assets/${proj.img}`} alt={proj.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top" />
                      </div>
                  </div>
                  <CardContent className="p-8 bg-white">
                    <CardTitle className="text-3xl font-black mb-3 flex items-center justify-between uppercase">
                      {proj.title}
                      <ArrowUpRight className="w-8 h-8 text-black stroke-[3px] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </CardTitle>
                    <CardDescription className="text-lg font-bold text-gray-700">
                      {proj.desc}
                    </CardDescription>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-center mb-16 uppercase">
          Frequently
          <br /> Asked Questions.
        </h2>
        <Accordion className="w-full border-4 border-black shadow-[12px_12px_0_0_#000] bg-white">
          {[
            {
              q: "Do you use templates?",
              a: "Everything is coded from scratch. No page builders like WordPress Elementor, Wix, or Webflow. Just clean code tailored to your needs.",
            },
            {
              q: "How long does a project take?",
              a: "A typical landing page takes 1-2 weeks. Larger websites or web apps can take 4-8 weeks depending on the complexity.",
            },
            {
              q: "What is your tech stack?",
              a: "I specialize in React, Next.js, and Tailwind CSS. For the backend, I can integrate with Supabase or Firebase if needed.",
            },
          ].map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b-4 border-black last:border-b-0">
              <AccordionTrigger className="text-xl md:text-3xl font-black p-6 hover:no-underline hover:bg-yellow-200 transition-colors text-left uppercase">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-lg text-black font-bold p-6 pt-0 leading-relaxed bg-white">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
