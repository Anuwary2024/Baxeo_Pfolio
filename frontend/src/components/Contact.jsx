import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Phone, Send } from "lucide-react";
import { submitContact } from "../api/client";
import { getAllSocialLinks, SITE } from "../config/site";
import SocialIconBar from "./SocialIconBar";

export default function Contact({ profile }) {
  const p = { ...SITE, ...profile };
  const allSocial = getAllSocialLinks();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      const res = await submitContact(form);
      setStatus({ type: "success", text: res.message });
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        text: "Could not send message. Use the social links or call/email directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-blue-50/50 to-white dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-950" />
      <div className="section-container relative">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Call, email, or message me on any platform below.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <SocialIconBar links={allSocial} size="lg" />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="card h-full border-blue-200 bg-gradient-to-br from-white to-blue-50">
              <h3 className="text-lg font-bold text-blue-900 dark:text-white">Direct contact</h3>
              <ul className="mt-6 space-y-5">
                <li>
                  <p className="text-xs font-bold uppercase text-blue-600">Phone</p>
                  <a
                    href={`tel:+${SITE.phoneWhatsApp}`}
                    className="mt-1 inline-flex items-center gap-2 text-lg font-semibold text-slate-800 hover:text-blue-700"
                  >
                    <Phone size={18} className="text-blue-600" />
                    {p.phone || SITE.phone}
                  </a>
                </li>
                <li>
                  <p className="text-xs font-bold uppercase text-blue-600">Email</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-1 block break-all font-semibold text-blue-700 hover:underline"
                  >
                    {SITE.email}
                  </a>
                </li>
                <li>
                  <p className="text-xs font-bold uppercase text-blue-600">Location</p>
                  <p className="mt-1 font-medium text-slate-700">{p.location}</p>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="card space-y-4 lg:col-span-3"
          >
            <h3 className="text-lg font-bold text-blue-900 dark:text-white">Send a message</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium text-blue-900">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-blue-200 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-blue-900">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-blue-200 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium text-blue-900">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="w-full resize-none rounded-xl border border-blue-200 bg-white px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            {status.text && (
              <p
                className={`text-sm font-medium ${
                  status.type === "success" ? "text-green-600" : "text-red-600"
                }`}
              >
                {status.text}
              </p>
            )}
            <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">
              {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
