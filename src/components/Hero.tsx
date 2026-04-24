import { motion } from "motion/react";
import { Github, Mail, Phone, MapPin, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10"
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="px-4 py-1.5 rounded-full glass-card text-xs font-bold uppercase tracking-widest text-blue-400 mb-6 inline-block"
        >
          Active Profile
        </motion.span>
        
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter">
          KIRAN <span className="text-gradient">N</span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Bridging creative vision with technical delivery through 
          <span className="text-white"> structured leadership</span> and modern web execution.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 mb-12">
          <ContactItem icon={<Phone size={14} />} text="+91 8217346541" href="tel:+918217346541" />
          <ContactItem icon={<Mail size={14} />} text="kirankumar63607@gmail.com" href="mailto:kirankumar63607@gmail.com" />
          <ContactItem icon={<MapPin size={14} />} text="Bengaluru, Karnataka" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 rounded-2xl bg-white text-bg-dark font-black uppercase text-xs tracking-widest hover:bg-blue-400 transition-colors"
          >
            Update Resume
          </motion.button>
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 rounded-2xl glass-card font-black uppercase text-xs tracking-widest flex items-center gap-2"
          >
            <Github size={16} /> View GitHub
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}

function ContactItem({ icon, text, href }: { icon: React.ReactNode; text: string; href?: string }) {
  const content = (
    <div className="flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-300">
      <span className="text-brand-primary">{icon}</span>
      <span className="text-sm font-medium">{text}</span>
    </div>
  );

  return href ? <a href={href}>{content}</a> : content;
}
