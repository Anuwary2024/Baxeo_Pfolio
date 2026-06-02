import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { SITE } from "../config/site";
import { useTheme } from "../context/ThemeContext";

const links = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#qualifications", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
  { href: "/admin", label: "Admin" },
];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled
          ? "border-b border-blue-100 bg-white/95 shadow-md shadow-blue-100/50 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95"
          : "bg-white/80 backdrop-blur-sm dark:bg-slate-950/80"
      }`}
    >
      <nav className="section-container flex h-16 items-center justify-between gap-4">
        <a
          href="#hero"
          className="text-lg font-extrabold tracking-tight text-blue-700 dark:text-blue-400"
        >
          {SITE.initials}
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={SITE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={SITE.cvDownloadName}
            className="hidden items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 sm:inline-flex"
            aria-label="Download CV"
          >
            <Download size={14} aria-hidden />
            CV
          </a>
          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle dark mode"
            className="rounded-lg p-2 text-blue-700 transition hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-slate-800"
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            type="button"
            className="rounded-lg p-2 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-t border-blue-100 bg-white lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <ul className="flex flex-col gap-1 px-4 py-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50 dark:hover:bg-slate-800"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={SITE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={SITE.cvDownloadName}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-blue-600"
              >
                Download CV
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
