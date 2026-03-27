import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10 px-6 mt-10 border-t-8 border-yellow-400">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9] uppercase">
              Let's make
              <br />
              <span className="bg-white text-black px-2 mt-4 inline-block -skew-y-2 shadow-[8px_8px_0_0_#eab308]">it happen.</span>
            </h2>
            <p className="text-white text-lg md:text-2xl max-w-sm mb-10 font-bold border-l-4 border-yellow-400 pl-4">
              Ready to elevate your digital presence? Send me a message and let's craft something amazing.
            </p>
            <a 
              href="https://wa.me/60142061387"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-yellow-400 text-black hover:bg-yellow-500 rounded-none border-4 border-white px-8 py-8 text-xl font-black w-full md:w-auto shadow-[8px_8px_0_0_#fff] active:translate-x-[4px] active:translate-y-[4px] active:shadow-[4px_4px_0_0_#fff] uppercase tracking-wider transition-all"
            >
              hello@zhan.codes
            </a>
          </div>
          <div className="flex mt-12 md:mt-0 md:justify-end">
            <div className="space-y-6 font-black text-2xl text-white uppercase">
              <p><a href="https://www.linkedin.com/in/tauhusoya" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 hover:pl-4 transition-all flex items-center gap-2">LinkedIn  <ArrowUpRight className="w-8 h-8 stroke-[3px]" /></a></p>
              <p><a href="https://github.com/hifzh4n" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 hover:pl-4 transition-all flex items-center gap-2">GitHub  <ArrowUpRight className="w-8 h-8 stroke-[3px]" /></a></p>
              <p><a href="https://www.tiktok.com/@hifzh4n" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 hover:pl-4 transition-all flex items-center gap-2">TikTok  <ArrowUpRight className="w-8 h-8 stroke-[3px]" /></a></p>
              <p><a href="https://www.instagram.com/zhnfzy" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 hover:pl-4 transition-all flex items-center gap-2">Instagram  <ArrowUpRight className="w-8 h-8 stroke-[3px]" /></a></p>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-white font-mono text-base border-t-4 border-white pt-8 gap-4 md:gap-0 font-bold uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} zhan.codes.</p>
          <p className="font-black text-xl">
            &lt;/zhan.codes&gt;
          </p>
        </div>
      </div>
    </footer>
  );
}
