import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function Experience({ experience = [] }) {
  return (
    <section id="experience" className="py-20">
      <div className="section-container">
        <h2 className="section-title text-center">
          Work <span className="gradient-text">Experience</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600 dark:text-slate-400">
          Hands-on projects and professional growth in technology.
        </p>

        <div className="mt-12 space-y-6">
          {experience.map((exp, i) => (
            <motion.div
              key={`${exp.role}-${i}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card flex gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                <Briefcase size={24} />
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold">{exp.role}</h3>
                  <span className="text-sm text-blue-600 dark:text-blue-400">
                    {exp.period}
                  </span>
                </div>
                <p className="text-slate-500 dark:text-slate-400">{exp.company}</p>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
