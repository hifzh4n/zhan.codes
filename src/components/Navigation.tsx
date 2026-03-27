"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 z-50 flex items-center justify-between px-6 py-4 w-full bg-white text-black border-b-4 border-black transition-all duration-300 ${
          scrolled ? "py-3 shadow-[0_8px_0_0_#000]" : "py-5"
        }`}
      >
        <div className="font-black text-xl tracking-tight uppercase hover:bg-black hover:text-white px-2 py-1 transition-colors relative z-50">
          <Link href="/">&lt;/zhan.codes&gt;</Link>
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-base font-bold uppercase tracking-wider">
          <Link href="/" className="hover:underline decoration-4 underline-offset-4 transition-colors">
            Home
          </Link>
          <Link href="/projects" className="hover:underline decoration-4 underline-offset-4 transition-colors">
            Projects
          </Link>
          <Link href="/about" className="hover:underline decoration-4 underline-offset-4 transition-colors">
            About
          </Link>
        </div>
        
        {/* Desktop CTA */}
        <a
          href="https://wa.me/60142061387"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center justify-center bg-yellow-400 text-black hover:bg-yellow-500 rounded-none border-4 border-black shadow-[4px_4px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#000] font-black uppercase tracking-wider px-4 py-2"
        >
          Let's talk
        </a>

        {/* Mobile Hamburger Icon */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMenuOpen(true)}>
            <Menu className="w-8 h-8 stroke-[3px]" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-white p-4 sm:p-6 flex flex-col md:hidden animate-in fade-in duration-200">
          <div className="bg-black text-white p-8 border-4 border-black shadow-[8px_8px_0_0_#000] h-full flex flex-col">
            <div className="flex justify-between items-center mb-16">
              <div className="font-black text-xl tracking-tight uppercase">
                &lt;/zhan.codes&gt;
              </div>
              <button onClick={() => setIsMenuOpen(false)}>
                <X className="w-8 h-8 stroke-[3px]" />
              </button>
            </div>
            <div className="flex flex-col gap-10 text-3xl font-black">
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="hover:pl-4 transition-all">Home</Link>
              <Link href="/projects" onClick={() => setIsMenuOpen(false)} className="hover:pl-4 transition-all">Projects</Link>
              <Link href="/about" onClick={() => setIsMenuOpen(false)} className="hover:pl-4 transition-all">About</Link>
            </div>
            <div className="mt-auto">
              <a 
                href="https://wa.me/60142061387"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)} 
                className="w-full inline-flex items-center justify-center bg-yellow-400 text-black hover:bg-yellow-500 rounded-none border-4 border-black shadow-[4px_4px_0_0_#000] font-black text-xl py-6 uppercase tracking-wider"
              >
                Let's talk
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-6 z-50">
        {scrolled && (
          <Button
            size="icon"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="rounded-none w-14 h-14 bg-white text-black border-4 border-black hover:bg-gray-100 shadow-[4px_4px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all hidden md:flex"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right w-8 h-8 rotate-[-45deg]"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
          </Button>
        )}
        <a
          href="https://wa.me/60142061387"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-none w-14 h-14 bg-green-400 hover:bg-green-500 text-black border-4 border-black shadow-[8px_8px_0_0_#000] hover:scale-105 active:translate-x-[4px] active:translate-y-[4px] active:shadow-[4px_4px_0_0_#000] transition-all"
        >
          <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
          </svg>
        </a>
      </div>
    </>
  );
}
