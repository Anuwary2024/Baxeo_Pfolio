import { useEffect, useState } from "react";

export default function VisitorCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("visitor_count");
      const current = Number(saved || 0) + 1;
      window.localStorage.setItem("visitor_count", String(current));
      setCount(current);
    } catch (error) {
      setCount((prev) => prev + 1);
    }
  }, []);

  return (
    <div className="mt-6 inline-flex items-center justify-between gap-3 rounded-3xl border border-blue-200 bg-white/90 px-4 py-3 text-sm text-slate-700 shadow-sm shadow-slate-200/80 ring-1 ring-blue-100 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:shadow-slate-950/20 dark:ring-blue-900">
      <div>
        <p className="font-semibold">Visitor counter</p>
       
      </div>
      <div className="rounded-full bg-blue-600 px-3 py-1 text-sm font-bold text-white shadow-sm shadow-blue-600/30">
        {count}
      </div>
    </div>
  );
}
