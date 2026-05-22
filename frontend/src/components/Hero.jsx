import { motion } from "framer-motion";
import { Download, MapPin, Phone } from "lucide-react";
import { getHeroSocialLinks, SITE } from "../config/site";
import SocialIconBar from "./SocialIconBar";
import TypingText from "./TypingText";
import VisitorCounter from "./VisitorCounter";

export default function Hero({ profile }) {
  const p = { ...SITE, ...profile };
  const heroSocial = getHeroSocialLinks();
  const phrases = [
    "Data Science Student",
    "AI Developer",
    "Machine Learning",
    "Full-Stack Developer",
  ];
  const imageSrc = p.profileImage || SITE.profileImage;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-blue-100/40 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/30" />
      <div className="pointer-events-none absolute -right-24 top-20 h-[28rem] w-[28rem] rounded-full bg-blue-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-sky-300/25 blur-3xl" />

      <div className="section-container w-full">
        <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_auto] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="text-center lg:text-left"
          >
            <p className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-1 text-xs font-bold uppercase tracking-[0.25em] text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              Hello, I&apos;m
            </p>
            <h1 className="bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 bg-clip-text text-4xl font-extrabold leading-[1.1] tracking-tight text-transparent sm:text-5xl lg:text-[3.25rem]">
              {p.full_name || p.fullName || SITE.fullName}
            </h1>
            <p className="mt-3 text-lg font-semibold text-blue-800 dark:text-blue-200">
              {p.professional_title || p.professionalTitle}
            </p>
            <p className="mt-4 text-xl text-slate-600 dark:text-slate-400">
              <TypingText phrases={phrases} />
            </p>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 lg:mx-0 lg:text-lg dark:text-slate-400">
              {p.bio}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-600 lg:justify-start dark:text-slate-400">
              <span className="inline-flex items-center gap-2">
                <MapPin size={17} className="text-blue-600" />
                {p.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <Phone size={17} className="text-blue-600" />
                <a href={`tel:+${SITE.phoneWhatsApp}`} className="hover:text-blue-700">
                  {p.phone || SITE.phoneDisplay || SITE.phone}
                </a>
              </span>
              <span className="rounded-full bg-blue-600 px-3 py-0.5 text-xs font-semibold text-white">
                🇹🇿 Tanzania
              </span>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
              <a href="#contact" className="btn-primary">
                Contact Me
              </a>
              <a
                href={SITE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={SITE.cvDownloadName}
                className="btn-outline"
              >
                <Download size={18} aria-hidden />
                Download CV
              </a>
            </div>

            <VisitorCounter />
            <div className="mt-8 flex flex-col items-center lg:items-start">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                Find me on
              </p>
              <SocialIconBar links={heroSocial} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[34rem] overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/90 shadow-2xl shadow-slate-300/30 ring-1 ring-blue-100 dark:border-slate-700 dark:bg-slate-950/80 dark:ring-blue-900">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-sky-500/10" />
              <img
                src={imageSrc}
                alt={p.full_name || p.fullName || SITE.fullName}
                className="relative h-[32rem] w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
