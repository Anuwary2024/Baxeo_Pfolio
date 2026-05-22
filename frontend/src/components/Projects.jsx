import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Play } from "lucide-react";

export default function Projects({ projects = [] }) {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section id="projects" className="section-alt py-24">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Real systems I built — previews show how each one works.
          </p>
        </div>

        <div className="mt-14 space-y-16">
          {projects.map((project, i) => (
            <motion.article
              key={project.id || project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-12 ${
                i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="group relative overflow-hidden rounded-2xl border-2 border-blue-100 bg-white shadow-xl shadow-blue-100/60 dark:border-slate-700 dark:bg-slate-900">
                <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between bg-gradient-to-r from-blue-700 to-blue-500 px-4 py-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    Live preview
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveImage(project.image)}
                    className="flex items-center gap-1 rounded-lg bg-white/20 px-2 py-1 text-xs font-medium text-white backdrop-blur hover:bg-white/30"
                  >
                    <Play size={12} />
                    Expand
                  </button>
                </div>
                <div className="mt-9 aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={project.image}
                    alt={`${project.name} screenshot`}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="card border-blue-200/80">
                <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                  Project {i + 1}
                </span>
                <h3 className="mt-3 text-2xl font-bold text-blue-900 dark:text-white">
                  {project.name}
                </h3>
                <p className="mt-3 text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>
                {project.how_it_works && (
                  <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/60 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                      How it works
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.how_it_works}
                    </p>
                  </div>
                )}
                {project.tags && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200 dark:bg-slate-800 dark:text-blue-300 dark:ring-blue-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-6 flex flex-wrap gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-600 dark:text-slate-300"
                    >
                      <Github size={18} />
                      Source code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                    >
                      <ExternalLink size={18} />
                      Live demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-sm"
            onClick={() => setActiveImage(null)}
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={activeImage}
              alt="Project preview enlarged"
              className="max-h-[90vh] max-w-4xl rounded-2xl border-4 border-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
