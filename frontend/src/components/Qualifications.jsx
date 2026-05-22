import { motion } from "framer-motion";
import { ExternalLink, GraduationCap } from "lucide-react";

export default function Qualifications({ qualifications = [] }) {
  return (
    <section id="qualifications" className="py-20">
      <div className="section-container">
        <h2 className="section-title text-center">
          <span className="gradient-text">Qualifications</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600 dark:text-slate-400">
          Academic studies, IBM Cognitive Class certifications, and continuous learning.
        </p>

        <div className="relative mt-12">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-blue-200 dark:bg-blue-900 md:left-1/2 md:-translate-x-px" />
          {qualifications.map((q, i) => (
            <motion.div
              key={`${q.degree}-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`relative mb-10 flex md:w-1/2 ${
                i % 2 === 0 ? "md:ml-0 md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
              }`}
            >
              <div
                className={`absolute top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg ${
                  i % 2 === 0
                    ? "left-0 md:left-auto md:right-0 md:translate-x-1/2"
                    : "left-0 md:left-0 md:-translate-x-1/2"
                }`}
              >
                <GraduationCap size={20} />
              </div>
              <div className="card ml-14 w-full md:ml-0">
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {q.period}
                </p>
                <h3 className="mt-1 text-lg font-bold">{q.degree}</h3>
                <p className="text-slate-500 dark:text-slate-400">{q.institution}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {q.description}
                </p>
                {q.certificate_url && (
                  <a
                    href={q.certificate_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800"
                  >
                    <ExternalLink size={14} />
                    View certificate
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
