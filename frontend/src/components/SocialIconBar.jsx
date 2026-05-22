import { motion } from "framer-motion";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const iconMap = {
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
  email: MdEmail,
  linkedin: FaLinkedin,
  github: FaGithub,
  tiktok: FaTiktok,
  youtube: FaYoutube,
  twitter: FaXTwitter,
};

/**
 * Bordered rounded-square icons (professional portfolio style).
 * Place your profile URLs in frontend/src/config/site.js → SOCIAL_ACCOUNTS
 */
export default function SocialIconBar({ links, className = "", size = "md" }) {
  if (!links?.length) return null;

  const box =
    size === "lg"
      ? "h-14 w-14 rounded-2xl [&_svg]:size-[22px]"
      : "h-12 w-12 rounded-2xl [&_svg]:size-5";

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {links.map((item, i) => {
        const Icon = iconMap[item.icon];
        if (!Icon) return null;
        return (
          <motion.a
            key={item.id}
            href={item.href}
            target={item.id === "email" ? "_self" : "_blank"}
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -3 }}
            className={`group ${box} flex items-center justify-center border-2 border-slate-300/90 bg-white text-slate-700 shadow-sm transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:bg-slate-800 dark:hover:text-blue-400`}
            aria-label={item.label}
            title={item.label}
          >
            <Icon className="transition group-hover:scale-110" />
          </motion.a>
        );
      })}
    </div>
  );
}
