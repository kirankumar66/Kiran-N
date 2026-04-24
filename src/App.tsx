/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import Background from "./components/Background";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";

export default function App() {
  return (
    <div className="relative min-h-screen selection:bg-brand-primary selection:text-white">
      <Background />
      
      {/* Navbar - Simple Overlay */}
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-slate-950/20 border-b border-white/5">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-black tracking-[0.2em] uppercase"
        >
          KIRAN <span className="text-blue-400">.</span>
        </motion.div>
        
        <div className="hidden md:flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
          {["Home", "Skills", "Projects", "Milestones"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors">
              {item}
            </a>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2.5 rounded-xl glass-card font-black text-blue-400"
          >
            Resume
          </motion.button>
        </div>
      </nav>

      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="skills" className="relative">
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-brand-primary/5 to-transparent pointer-events-none" />
          <Skills />
        </section>

        <section id="projects">
          <Projects />
        </section>
      </main>

      <footer className="py-20 px-6 border-t border-white/5 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 italic">Let's build something <span className="text-gradient">extraordinary</span> together.</h2>
          <div className="flex justify-center gap-6 mb-12">
            {/* Social icons placeholder if needed */}
          </div>
          <p className="text-white/20 text-sm font-mono tracking-widest uppercase">
            © 2024 KIRAN N • DESIGNED FOR IMPACT
          </p>
        </div>
      </footer>
    </div>
  );
}

