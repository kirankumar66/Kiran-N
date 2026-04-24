import { motion } from "motion/react";
import { Code2, Database, Terminal, Cpu, Users, MessageSquare, ListTodo, Award, GraduationCap } from "lucide-react";

export default function Skills() {
  const technicalSkills = [
    { name: "Programming", items: ["C", "C++", "Java", "Python"], icon: <Code2 className="text-blue-400" /> },
    { name: "Web Development", items: ["HTML", "CSS", "JavaScript"], icon: <Cpu className="text-purple-400" /> },
    { name: "Databases", items: ["MySQL", "MS Access"], icon: <Database className="text-green-400" /> },
    { name: "Tools", items: ["VS Code", "GitHub", "Power BI", "Excel"], icon: <Terminal className="text-orange-400" /> },
  ];

  const softSkills = [
    { 
      name: "Communication", 
      desc: "Mastery in stakeholder alignment, technical translation, and persuasive storytelling for team-wide clarity.",
      percentage: "92%",
      p: "92%"
    },
    { 
      name: "Task Management", 
      desc: "Expert in Agile workflows and bottleneck identification, ensuring consistent project velocity and quality.",
      percentage: "88%",
      p: "88%"
    },
    { 
      name: "Leadership Quality", 
      desc: "Natural ability to navigate complex structures while maintaining team morale and guiding mentees.",
      percentage: "95%",
      p: "95%"
    },
    { 
      name: "Teamwork", 
      desc: "High-level collaboration with cross-functional partners to drive collective success.",
      percentage: "90%",
      p: "90%"
    }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Technical Skills */}
        <div className="flex-1">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-blue-400 uppercase tracking-[0.3em] mb-12"
          >
            Capabilities
          </motion.h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {technicalSkills.map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 rounded-3xl"
              >
                <div className="mb-4 opacity-50">{skill.icon}</div>
                <h3 className="text-lg font-bold mb-3">{skill.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, i) => (
                    <span key={i} className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-white/5 rounded text-white/40">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Qualities with Rings */}
        <div className="flex-1">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-blue-400 uppercase tracking-[0.3em] mb-12"
          >
            Core Execution
          </motion.h2>

          <div className="grid grid-cols-1 gap-4">
            {softSkills.map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 rounded-3xl flex gap-6 items-center"
              >
                <div className="skill-ring shrink-0" style={{ '--p': skill.p } as React.CSSProperties}>
                  <span className="relative text-[10px] font-black text-white">{skill.percentage}</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">{skill.name}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{skill.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-24">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Education & Qualification
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <EDUCard 
            degree="BCA" 
            inst="Vidya First Grade College, Tumkur" 
            univ="Tumkur University" 
            icon={<GraduationCap className="text-blue-400" />}
          />
          <EDUCard 
            degree="PUC" 
            inst="Sharadhamba PU College" 
            univ="Karnataka Board" 
            icon={<GraduationCap className="text-indigo-400" />}
          />
          <EDUCard 
            degree="SSLC" 
            inst="Govt Adarsha School" 
            univ="Karnataka Board" 
            icon={<GraduationCap className="text-purple-400" />}
          />
        </div>
      </div>
    </section>
  );
}

function EDUCard({ degree, inst, univ, icon }: { degree: string, inst: string, univ: string, icon: React.ReactNode }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-card p-10 rounded-3xl text-center relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        {icon}
      </div>
      <div className="text-blue-400 text-3xl font-black mb-3">{degree}</div>
      <div className="font-bold text-lg mb-1">{inst}</div>
      <div className="text-white/30 text-xs uppercase tracking-widest mt-2">{univ}</div>
    </motion.div>
  );
}
