import { motion } from "motion/react";
import { FolderRoot, ExternalLink, Github, Award, CheckCircle2 } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Smart Student Management System",
      desc: "A comprehensive CRUD application developed using Java and MySQL to manage academic records, attendance, and student performance metrics efficiently.",
      tags: ["Java", "MySQL", "JDBC", "Swing"],
      link: "#"
    },
    {
      title: "Interactive Personal Portfolio",
      desc: "A modern, responsive portfolio website built with clean HTML/CSS and JavaScript to showcase professional projects and skill progression.",
      tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      link: "#"
    }
  ];

  const certifications = [
    { name: "Web Development Internship", shop: "AIKSHETRA TECH SOLUTIONS", date: "2024" },
    { name: "Python Programming", shop: "Great Learning", date: "2023" },
    { name: "Basics of Data Analytics", shop: "Great Learning", date: "2023" }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
      <div className="flex flex-col lg:flex-row gap-20">
        {/* Projects List */}
        <div className="lg:w-2/3">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12"
          >
            Featured Projects
          </motion.h2>
          
          <div className="grid grid-cols-1 gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-10 rounded-[32px] group relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="p-4 bg-white/5 rounded-2xl">
                    <FolderRoot className="text-blue-400" size={24} />
                  </div>
                  <div className="flex gap-4">
                    <a href={project.link} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all"><Github size={18} /></a>
                    <a href={project.link} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-white/10 hover:text-white transition-all"><ExternalLink size={18} /></a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-8 max-w-xl">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-white/5 rounded-lg text-white/30 border border-white/5">{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Experience & Certs */}
        <div className="lg:w-1/3">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-blue-400 uppercase tracking-[0.3em] mb-12"
          >
            Recognition
          </motion.h2>

          <div className="space-y-4">
            <div className="glass-card p-8 rounded-[32px] mb-8">
              <div className="flex items-center gap-3 mb-8 text-blue-400 opacity-50">
                <Award size={20} />
                <span className="font-bold uppercase tracking-[0.2em] text-[10px]">Professional Credits</span>
              </div>
              <div className="space-y-8">
                {certifications.map((cert, i) => (
                  <div key={i} className="flex gap-5 group">
                    <CheckCircle2 size={16} className="text-blue-500 shrink-0 mt-1 opacity-50" />
                    <div>
                      <div className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors">{cert.name}</div>
                      <div className="text-[10px] text-white/20 uppercase tracking-widest mt-1.5">{cert.shop}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-8 rounded-[32px]">
              <h3 className="text-sm font-black uppercase tracking-widest text-white/20 mb-6">Extra-Curricular</h3>
              <ul className="text-white/40 space-y-4 text-xs font-medium list-none">
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></span> State-level Hackathon Participant</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-purple-500/50"></span> Workshop Organizer</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-pink-500/50"></span> Digital Literacy Volunteer</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></span> Coding Finalist (Java/Python)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
