import { motion } from "framer-motion";
import { Brain, Cloud, Code2, Database, FileSpreadsheet, Cpu, Layers, GitBranch, BarChart3 } from "lucide-react";

const highlights = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    text: "Building intelligent systems with NLP, clustering, and predictive models.",
  },
  {
    icon: Database,
    title: "Data Science",
    text: "Turning data into insights through statistics, visualization, and analysis.",
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    text: "Crafting responsive React frontends and Flask REST APIs.",
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    text: "Deploying applications on Vercel, Render, and modern DevOps workflows.",
  },
];

export default function About({ profile }) {
  const p = profile || {};

  return (
    <section id="about" className="py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-400">
            {p.bio}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_420px] items-start">
          <div>
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50/80 p-6 shadow-sm shadow-slate-200/50 dark:border-slate-700 dark:bg-slate-900/70 dark:shadow-none">
              <p className="text-xs uppercase tracking-[0.32em] text-blue-600">
                Core expertise
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                Python, Analytics, Machine Learning with Django
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
                <p>
                  <span className="font-semibold text-slate-900 dark:text-white">Python</span> — building efficient data pipelines, automation scripts, and analytics workflows using Pandas, NumPy and Jupyter.
                </p>
                <p>
                  <span className="font-semibold text-slate-900 dark:text-white">Analytics</span> — turning raw data into insights through visualization, reporting, and statistical modeling for smarter decisions.
                </p>
                <p>
                  <span className="font-semibold text-slate-900 dark:text-white">Machine Learning with Django</span> — deploying intelligent web apps using Django backends and ML models for real-world business use cases.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card group"
                >
                  <item.icon className="mb-4 h-10 w-10 text-blue-600 transition group-hover:scale-110" />
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-xl shadow-slate-500/10 dark:border-slate-700 dark:bg-slate-900/70"
          >
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">
                Data Science Stack
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                Tools in motion
              </h3>
            </div>

            <div className="relative mx-auto mt-8 h-[20rem] w-[20rem] overflow-hidden rounded-full bg-gradient-to-br from-blue-100 via-slate-50 to-sky-200 p-6 shadow-inner shadow-blue-500/10 dark:from-slate-900 dark:via-slate-950 dark:to-blue-950">
              <div className="absolute inset-0 rounded-full border border-blue-200/70 dark:border-slate-700/70" />
              <div className="relative h-full w-full animate-spin" style={{ animationDuration: "18s" }}>
                {[
                  { icon: Code2, style: { top: "10%", left: "50%", transform: "translate(-50%, -50%)" } },
                  { icon: FileSpreadsheet, style: { top: "28%", left: "84%", transform: "translate(-50%, -50%)" } },
                  { icon: Cpu, style: { top: "64%", left: "84%", transform: "translate(-50%, -50%)" } },
                  { icon: Database, style: { top: "90%", left: "50%", transform: "translate(-50%, -50%)" } },
                  { icon: Layers, style: { top: "64%", left: "16%", transform: "translate(-50%, -50%)" } },
                  { icon: GitBranch, style: { top: "28%", left: "16%", transform: "translate(-50%, -50%)" } },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className="absolute rounded-full bg-white/90 p-4 shadow-lg shadow-blue-500/10 dark:bg-slate-950/80 dark:shadow-slate-800/40"
                      style={item.style}
                    >
                      <Icon className="h-7 w-7 text-blue-600" />
                    </div>
                  );
                })}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/90 text-center shadow-lg shadow-blue-500/10 dark:bg-slate-950/80 dark:shadow-slate-800/40">
                    <div>
                      <p className="text-xs uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">
                        Data
                      </p>
                      <p className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                        Science
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              {[
                { icon: Code2, label: "Python" },
                { icon: FileSpreadsheet, label: "Excel" },
                { icon: Database, label: "Machine Learning" },
                { icon: Cpu, label: "AI / Data" },
                { icon: Layers, label: "Full-Stack" },
                { icon: GitBranch, label: "JavaScript / Web" },
                { icon: BarChart3, label: "Analytics" },
              ].map((tool) => (
                <div
                  key={tool.label}
                  className="flex items-center gap-3 rounded-3xl bg-slate-50 px-4 py-3 text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-300"
                >
                  <tool.icon className="h-5 w-5 text-blue-600" />
                  <span className="font-medium">{tool.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
