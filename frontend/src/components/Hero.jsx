import { motion } from "framer-motion";
import { Download, MapPin, Phone } from "lucide-react";
import { getHeroSocialLinks, SITE } from "../config/site";
import SocialIconBar from "./SocialIconBar";
import TypingText from "./TypingText";

/** Small circular avatar beside introduction */
function ProfileAvatar({ className = "" }) {
  const imageSrc = SITE.profileImage;
  return (
    <div className={`shrink-0 ${className}`}>
      <div className="relative h-20 w-20 overflow-hidden rounded-full border-[3px] border-white bg-white shadow-lg shadow-blue-500/20 ring-2 ring-blue-300 sm:h-40 sm:w-40 lg:h-56 lg:w-56">
        <img
          src={imageSrc}
          alt={SITE.fullName}
          className="h-full w-full object-cover object-[center_15%]"
          width={224}
          height={224}
        />
      </div>
    </div>
  );
}

export default function Hero({ profile }) {
  const p = { ...SITE, ...profile };
  const heroSocial = getHeroSocialLinks();
  const phrases = [
    "Data Science Student",
    "AI Developer",
    "Machine Learning",
    "Full-Stack Developer",
  ];

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-blue-100/40 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/30" />
      <div className="pointer-events-none absolute -right-20 top-20 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-sky-300/25 blur-3xl" />

      <div className="section-container w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto w-full max-w-6xl text-center lg:mx-0 lg:max-w-none lg:text-left"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_auto] lg:items-center lg:gap-16">
            <div className="space-y-6">
              <div className="flex justify-center lg:justify-start">
                <span className="mb-2 inline-block rounded-full bg-blue-100 px-4 py-1 text-xs font-bold uppercase tracking-[0.25em] text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  Hello, I&apos;m
                </span>
              </div>
              <div className="space-y-4 text-left">
                <h1 className="bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 bg-clip-text text-3xl font-extrabold leading-[1.12] tracking-tight text-transparent sm:text-4xl lg:text-5xl">
                  {p.full_name || p.fullName || SITE.fullName}
                </h1>
                <p className="text-lg font-semibold text-blue-800 dark:text-blue-200">
                  {p.professional_title || p.professionalTitle}
                </p>
                <p className="text-lg text-slate-600 sm:text-xl dark:text-slate-400">
                  <TypingText phrases={phrases} />
                </p>
                <p className="max-w-3xl text-base leading-relaxed text-slate-600 lg:text-lg dark:text-slate-400">
                  {p.bio}
                </p>
              </div>

              <div className="grid gap-4 text-sm text-slate-600 dark:text-slate-400 sm:grid-cols-2">
                <div className="inline-flex items-center gap-2">
                  <MapPin size={17} className="text-blue-600" />
                  <span>{p.location}</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <Phone size={17} className="text-blue-600" />
                  <a href={`tel:+${SITE.phoneWhatsApp}`} className="hover:text-blue-700">
                    {p.phone || SITE.phoneDisplay || SITE.phone}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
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

              <div className="flex flex-col items-center lg:items-start">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Find me on
                </p>
                <SocialIconBar links={heroSocial} />
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-white/90 p-6 shadow-2xl shadow-blue-200/30 dark:border-slate-800 dark:bg-slate-900/90">
                <ProfileAvatar className="mx-auto" />
                <div className="mt-6 text-center">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">
                    Profile
                  </p>
                  <p className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                    {p.full_name || p.fullName || SITE.fullName}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {p.professional_title || p.professionalTitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
