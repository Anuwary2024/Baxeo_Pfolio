/**
 * ═══════════════════════════════════════════════════════════════
 *  EDIT YOUR DETAILS & SOCIAL LINKS HERE (one place)
 * ═══════════════════════════════════════════════════════════════
 */
export const SOCIAL_ACCOUNTS = {
  instagram: "https://www.instagram.com/baxeo_1african9",
  linkedin: "https://www.linkedin.com/in/bakari-omari",
  github: "https://github.com/Baxeo1",
  tiktok: "",
  youtube: "https://www.youtube.com/@BaxeoAfrican",
  twitter: "",
};

export const SITE = {
  fullName: "BAKARI O. SEIPH",
  shortName: "BAKARI O. SEIPH",
  initials: "BOS",
  professionalTitle: "Data Science Student & AI Developer",
  location: "Dar es Salaam, Tanzania",
  email: "mpilikenebakari31@gmail.com",
  phone: "0686295025",
  phoneDisplay: "0686 295 025",
  phoneWhatsApp: "255686295025",
  bio: "Passionate Data Science student focused on Artificial Intelligence, Machine Learning, Cloud Computing, and Full-Stack Development.",
  profileImage: "/profile-photo.png",
  cvUrl: "/cv-bakari-o-seiph.html",
  cvDownloadName: "BAKARI-O-SEIPH-CV.html",
};

const waMessage = encodeURIComponent(
  "Hello BAKARI, I viewed your portfolio and would like to connect."
);

/** Icons shown below hero buttons (add URL in SOCIAL_ACCOUNTS above) */
export function getHeroSocialLinks() {
  const links = [
    {
      id: "instagram",
      label: "Instagram",
      href: SOCIAL_ACCOUNTS.instagram,
      icon: "instagram",
      show: Boolean(SOCIAL_ACCOUNTS.instagram?.trim()),
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: `https://wa.me/${SITE.phoneWhatsApp}?text=${waMessage}`,
      icon: "whatsapp",
      show: true,
    },
    {
      id: "email",
      label: "Email",
      href: `mailto:${SITE.email}?subject=${encodeURIComponent("Portfolio — BAKARI O. SEIPH")}`,
      icon: "email",
      show: true,
    },
  ];
  return links.filter((l) => l.show && l.href);
}

/** All channels for contact/footer (includes optional platforms when URL is set) */
export function getAllSocialLinks() {
  const optional = [
    { id: "linkedin", label: "LinkedIn", href: SOCIAL_ACCOUNTS.linkedin, icon: "linkedin" },
    { id: "github", label: "GitHub", href: SOCIAL_ACCOUNTS.github, icon: "github" },
    { id: "tiktok", label: "TikTok", href: SOCIAL_ACCOUNTS.tiktok, icon: "tiktok" },
    { id: "youtube", label: "YouTube", href: SOCIAL_ACCOUNTS.youtube, icon: "youtube" },
    { id: "twitter", label: "X", href: SOCIAL_ACCOUNTS.twitter, icon: "twitter" },
  ];
  return [
    ...getHeroSocialLinks(),
    ...optional.filter((o) => o.href?.trim()),
  ];
}

/** @deprecated use getHeroSocialLinks */
export const socialChannels = getAllSocialLinks();
