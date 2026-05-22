import { Heart } from "lucide-react";
import { getAllSocialLinks, SITE } from "../config/site";
import SocialIconBar from "./SocialIconBar";

export default function Footer({ profile }) {
  const year = new Date().getFullYear();
  const name = profile?.full_name || SITE.fullName;

  return (
    <footer className="border-t border-blue-100 bg-gradient-to-r from-blue-900 to-blue-700 py-14 text-white">
      <div className="section-container space-y-8 text-center">
        <p className="text-2xl font-extrabold tracking-tight">{name}</p>
        <p className="text-sm text-blue-100">
          {SITE.email} · {SITE.phone}
        </p>
        <div className="flex justify-center [&_a]:border-white/40 [&_a]:bg-white/10 [&_a]:text-white [&_a]:hover:border-white [&_a]:hover:bg-white [&_a]:hover:text-blue-700">
          <SocialIconBar links={getAllSocialLinks()} />
        </div>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/20 pt-8 text-sm text-blue-100 sm:flex-row">
          <p>© {year} {name}. Cloud Computing Assignment 1.</p>
          <p className="flex items-center gap-2">
            Built with
            <Heart size={14} className="fill-white text-white" aria-hidden />
            React &amp; Flask
          </p>
        </div>
      </div>
    </footer>
  );
}
