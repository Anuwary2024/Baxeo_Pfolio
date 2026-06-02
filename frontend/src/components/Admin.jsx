import { useState } from "react";
import { login, fetchAllData, updateAllData } from "../api/client";

const sections = [
  { key: "profile", label: "Profile" },
  { key: "skills", label: "Skills" },
  { key: "projects", label: "Projects" },
  { key: "qualifications", label: "Qualifications" },
  { key: "experience", label: "Experience" },
  { key: "raw", label: "Raw JSON" },
];

const emptyTemplates = {
  skills: { name: "New skill", level: 50 },
  projects: {
    id: Date.now(),
    name: "New project",
    description: "",
    how_it_works: "",
    image: "",
    github: "",
    demo: "",
    tags: [],
  },
  qualifications: {
    degree: "New qualification",
    institution: "",
    period: "",
    description: "",
    certificate_url: "",
  },
  experience: {
    role: "New role",
    company: "",
    period: "",
    description: "",
  },
};

export default function Admin() {
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(null);
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [status, setStatus] = useState("");

  async function handleLogin() {
    setStatus("Logging in...");
    try {
      const res = await login(password);
      if (res?.token) {
        setToken(res.token);
        setStatus("Logged in");
        await loadData();
      } else {
        setStatus(res?.error || "Login failed");
      }
    } catch (err) {
      setStatus("Login error");
    }
  }

  function handleLogout() {
    setToken(null);
    setData(null);
    setStatus("Logged out");
  }

  async function loadData() {
    setStatus("Loading data...");
    try {
      const d = await fetchAllData();
      setData(d);
      setStatus("Loaded");
    } catch (err) {
      setStatus("Load failed");
    }
  }

  async function handleSave() {
    setStatus("Saving...");
    try {
      const res = await updateAllData(data, token);
      if (res?.success) {
        setData(res.data);
        setStatus("Saved successfully");
      } else {
        setStatus(res?.error || "Save failed");
      }
    } catch (err) {
      setStatus("Save error");
    }
  }

  function updateProfileField(key, value) {
    setData((prev) => ({
      ...prev,
      profile: { ...(prev?.profile || {}), [key]: value },
    }));
  }

  function updateArrayItem(section, index, key, value) {
    setData((prev) => {
      const list = Array.isArray(prev?.[section]) ? [...prev[section]] : [];
      const item = { ...list[index] };
      item[key] = key === "tags" ? value.split(",").map((tag) => tag.trim()).filter(Boolean) : value;
      list[index] = item;
      return { ...prev, [section]: list };
    });
  }

  function addArrayItem(section) {
    setData((prev) => {
      const list = Array.isArray(prev?.[section]) ? [...prev[section]] : [];
      const newItem = { ...emptyTemplates[section], id: Date.now() };
      return { ...prev, [section]: [...list, newItem] };
    });
  }

  function removeArrayItem(section, index) {
    setData((prev) => {
      const list = Array.isArray(prev?.[section]) ? [...prev[section]] : [];
      list.splice(index, 1);
      return { ...prev, [section]: list };
    });
  }

  function renderProfileSection() {
    if (!data?.profile) return null;
    const profile = data.profile;
    return (
      <div className="space-y-6">
        <div className="grid gap-4 lg:grid-cols-2">
          {[
            { key: "full_name", label: "Full name" },
            { key: "professional_title", label: "Title" },
            { key: "location", label: "Location" },
            { key: "email", label: "Email" },
            { key: "phone", label: "Phone" },
            { key: "phone_whatsapp", label: "WhatsApp" },
            { key: "github", label: "GitHub URL" },
            { key: "linkedin", label: "LinkedIn URL" },
            { key: "instagram", label: "Instagram URL" },
            { key: "facebook", label: "Facebook URL" },
            { key: "cv_url", label: "CV URL" },
          ].map((field) => (
            <label key={field.key} className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              {field.label}
              <input
                type="text"
                value={profile[field.key] || ""}
                onChange={(e) => updateProfileField(field.key, e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400"
              />
            </label>
          ))}
        </div>

        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          Bio
          <textarea
            value={profile.bio || ""}
            onChange={(e) => updateProfileField("bio", e.target.value)}
            className="mt-2 min-h-[140px] w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400"
          />
        </label>
      </div>
    );
  }

  function renderListSection(section) {
    const list = Array.isArray(data?.[section]) ? data[section] : [];
    const labels = {
      skills: "Skill",
      projects: "Project",
      qualifications: "Qualification",
      experience: "Experience",
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{labels[section]} list</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Use the form fields to update the backend content directly.</p>
          </div>
          <button
            type="button"
            onClick={() => addArrayItem(section)}
            className="btn-outline"
          >
            Add {labels[section]}
          </button>
        </div>

        <div className="space-y-5">
          {list.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
              No items yet. Click Add to insert a new entry.
            </div>
          ) : (
            list.map((item, index) => (
              <div key={`${section}-${index}`} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{labels[section]} {index + 1}</h3>
                  <button
                    type="button"
                    onClick={() => removeArrayItem(section, index)}
                    className="rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 dark:bg-red-950 dark:text-red-300"
                  >
                    Remove
                  </button>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {section === "skills" && (
                    <>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                        Name
                        <input
                          type="text"
                          value={item.name || ""}
                          onChange={(e) => updateArrayItem(section, index, "name", e.target.value)}
                          className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                        />
                      </label>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                        Level
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={item.level ?? 0}
                          onChange={(e) => updateArrayItem(section, index, "level", Number(e.target.value))}
                          className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                        />
                      </label>
                    </>
                  )}
                  {section === "projects" && (
                    <>
                      {[
                        { key: "name", label: "Name" },
                        { key: "description", label: "Description" },
                        { key: "how_it_works", label: "How it works" },
                        { key: "image", label: "Image path" },
                        { key: "github", label: "GitHub URL" },
                        { key: "demo", label: "Demo URL" },
                        { key: "tags", label: "Tags (comma separated)" },
                      ].map((field) => (
                        <label key={field.key} className="block text-sm font-medium text-slate-700 dark:text-slate-200 sm:col-span-2">
                          {field.label}
                          <textarea
                            value={field.key === "tags" ? (item.tags || []).join(", ") : item[field.key] || ""}
                            onChange={(e) => updateArrayItem(section, index, field.key, e.target.value)}
                            className="mt-2 w-full min-h-[100px] rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                          />
                        </label>
                      ))}
                    </>
                  )}
                  {section === "qualifications" && (
                    <>
                      {[
                        { key: "degree", label: "Degree" },
                        { key: "institution", label: "Institution" },
                        { key: "period", label: "Period" },
                        { key: "description", label: "Description" },
                        { key: "certificate_url", label: "Certificate URL" },
                      ].map((field) => (
                        <label key={field.key} className="block text-sm font-medium text-slate-700 dark:text-slate-200 sm:col-span-2">
                          {field.label}
                          <input
                            type="text"
                            value={item[field.key] || ""}
                            onChange={(e) => updateArrayItem(section, index, field.key, e.target.value)}
                            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                          />
                        </label>
                      ))}
                    </>
                  )}
                  {section === "experience" && (
                    <>
                      {[
                        { key: "role", label: "Role" },
                        { key: "company", label: "Company" },
                        { key: "period", label: "Period" },
                        { key: "description", label: "Description" },
                      ].map((field) => (
                        <label key={field.key} className="block text-sm font-medium text-slate-700 dark:text-slate-200 sm:col-span-2">
                          {field.label}
                          <input
                            type={field.key === "description" ? "text" : "text"}
                            value={item[field.key] || ""}
                            onChange={(e) => updateArrayItem(section, index, field.key, e.target.value)}
                            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                          />
                        </label>
                      ))}
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  function renderRawSection() {
    return (
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
        Raw JSON data
        <textarea
          value={JSON.stringify(data || {}, null, 2)}
          onChange={(e) => {
            try {
              const parsed = JSON.parse(e.target.value);
              setData(parsed);
              setStatus("JSON updated in editor");
            } catch {
              setStatus("Invalid JSON format");
            }
          }}
          className="mt-2 min-h-[420px] w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-mono text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400"
        />
      </label>
    );
  }

  const activeSection = sections.find((item) => item.key === activeTab)?.key;

  return (
    <div className="min-h-screen bg-slate-50 py-10 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-gradient-to-r from-blue-700 via-sky-600 to-cyan-500 p-10 text-white shadow-2xl shadow-sky-500/20">
          <h1 className="text-4xl font-extrabold tracking-tight">Admin Control Panel</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-blue-100">
            Edit all frontend details directly from this backend admin interface. Use the tabs to manage profile, skills, projects, qualifications, experience, and raw JSON data.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="space-y-5 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/30 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-sky-400">Authentication</p>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Password
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </label>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleLogin}
                    className="btn-primary"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn-outline"
                  >
                    Logout
                  </button>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">USE ADMIN PASSWORD TO SIGN IN </p>
              </div>
            </div>

            <div className="space-y-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Workspace</p>
                <button
                  type="button"
                  onClick={loadData}
                  className="btn-outline"
                >
                  Refresh
                </button>
              </div>
              <button
                type="button"
                onClick={handleSave}
                className="btn-primary w-full"
                disabled={!token || !data}
              >
                Save changes
              </button>
              <div className="rounded-3xl bg-white/80 p-4 text-sm text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300">
                <p className="font-semibold text-slate-900 dark:text-slate-100">Status</p>
                <p className="mt-2 break-words">{status || "Awaiting login or action."}</p>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Sections</p>
              <div className="mt-4 space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.key}
                    type="button"
                    onClick={() => setActiveTab(section.key)}
                    className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                      activeTab === section.key
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <main className="space-y-6">
            {!token && (
              <div className="rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                <p className="text-lg font-semibold">Please login to manage frontend data.</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Use the login box on the left and then edit the fields once data is loaded.</p>
              </div>
            )}

            {token && data && (
              <div className="space-y-6">
                <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/20 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-sky-400">Current section</p>
                      <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{sections.find((item) => item.key === activeTab)?.label}</h2>
                    </div>
                    <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm dark:bg-slate-950">
                      Backend mode active — edits are saved to the JSON store.
                    </div>
                  </div>
                </div>

                <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/10 dark:border-slate-800 dark:bg-slate-900">
                  {activeSection === "profile" && renderProfileSection()}
                  {activeSection !== "profile" && activeSection !== "raw" && renderListSection(activeSection)}
                  {activeSection === "raw" && renderRawSection()}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
