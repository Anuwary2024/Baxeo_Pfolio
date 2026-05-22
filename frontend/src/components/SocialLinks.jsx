import { motion } from "framer-motion";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const icons = {
  whatsapp: FaWhatsapp,
  email: MdEmail,
  instagram: FaInstagram,
};

export default function SocialLinks({ channels, variant = "grid", className = "" }) {
  if (!channels?.length) return null;

  const isRow = variant === "row";

  return (
    <div
      className={
        isRow
          ? `flex flex-wrap gap-3 ${className}`
          : `grid grid-cols-2 gap-4 sm:grid-cols-4 ${className}`
      }
    >
      {channels.map((ch, i) => {
        const Icon = icons[ch.icon];
        return (
          <motion.a
            key={ch.id}
            href={ch.href}
            target={ch.id === "email" ? "_self" : "_blank"}
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={`group flex items-center gap-3 rounded-2xl px-4 py-4 text-white shadow-lg transition ${ch.color} ${
              isRow ? "min-w-[140px] flex-1 sm:flex-none" : ""
            }`}
            aria-label={`Contact via ${ch.label}`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              {Icon && <Icon size={22} className="text-white" />}
            </span>
            <span className="flex flex-col text-left">
              <span className="text-xs font-medium uppercase tracking-wide text-white/80">
                {ch.label}
              </span>
              <span className="text-sm font-semibold text-white group-hover:underline">
                {ch.id === "whatsapp" ? "Chat now" : ch.id === "email" ? "Send mail" : "Open profile"}
              </span>
            </span>
          </motion.a>
        );
      })}
    </div>
  );
}
