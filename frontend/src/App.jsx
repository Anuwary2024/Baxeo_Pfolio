import { useEffect, useState } from "react";
import {
  fetchExperience,
  fetchProfile,
  fetchProjects,
  fetchQualifications,
} from "./api/client";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Qualifications from "./components/Qualifications";
import Skills from "./components/Skills";
import { ThemeProvider } from "./context/ThemeContext";
import { SITE } from "./config/site";
import {
  fallbackExperience,
  fallbackProfile,
  fallbackProjects,
  fallbackQualifications,
} from "./data/fallback";

export default function App() {
  const [profile, setProfile] = useState({ ...SITE, ...fallbackProfile.profile });
  const [skills, setSkills] = useState(fallbackProfile.skills);
  const [projects, setProjects] = useState(fallbackProjects.projects);
  const [qualifications, setQualifications] = useState(
    fallbackQualifications.qualifications
  );
  const [experience, setExperience] = useState(fallbackExperience.experience);

  useEffect(() => {
    async function load() {
      try {
        const [prof, proj, qual, exp] = await Promise.all([
          fetchProfile(),
          fetchProjects(),
          fetchQualifications(),
          fetchExperience(),
        ]);
        if (prof?.profile) setProfile({ ...SITE, ...prof.profile });
        if (prof?.skills) setSkills(prof.skills);
        if (proj?.projects) setProjects(proj.projects);
        if (qual?.qualifications) setQualifications(qual.qualifications);
        if (exp?.experience) setExperience(exp.experience);
      } catch {
        /* use fallback data when API is offline */
      }
    }
    load();
  }, []);

  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Qualifications qualifications={qualifications} />
        <Projects projects={projects} />
        <Experience experience={experience} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </ThemeProvider>
  );
}
