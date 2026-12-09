"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const SECTIONS = [
  { id: "overview", label: "Top" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "awards", label: "Education" },
  { id: "notes", label: "Notes" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("overview");

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));

    // Active = last section whose top has passed 40% of the viewport, so short
    // sections (Education) can't be skipped. The page bottom always means Contact,
    // which is too short to ever reach that line.
    const onScroll = () => {
      const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let current = SECTIONS[0].id;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) current = id;
      }
      setActive(atBottom ? SECTIONS[SECTIONS.length - 1].id : current);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.theme = next ? "dark" : "light";
    } catch {}
  };

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* Floating theme toggle, no header bar */}
      <button
        onClick={toggle}
        aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        className="fixed top-4 right-4 md:top-5 md:right-6 z-50 p-2.5 rounded-full border border-[#E5E4E0] dark:border-[#252A36] bg-white/85 dark:bg-[#161A24]/85 backdrop-blur-md text-[#6B7280] dark:text-[#C3C8D4] hover:text-[#2456F0] dark:hover:text-[#7C97FF] shadow-sm transition-colors cursor-pointer"
      >
        {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>

      {/* Right-edge rail: scroll-spy section headers (desktop) */}
      <nav
        aria-label="Sections"
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-4"
      >
        {SECTIONS.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="group flex items-center gap-2.5 cursor-pointer"
            >
              <span
                className={`font-mono-ui text-[12px] transition-colors duration-300 ${
                  isActive
                    ? "text-[#2456F0] dark:text-[#7C97FF]"
                    : "text-[#6B7280] dark:text-[#9AA1B2] group-hover:text-[#1A1D23] dark:group-hover:text-[#F2F3F7]"
                }`}
              >
                {label}
              </span>
              <span
                className={`h-px transition-all duration-300 ${
                  isActive
                    ? "w-8 bg-[#2456F0] dark:bg-[#7C97FF]"
                    : "w-4 bg-[#C9CBD1] dark:bg-[#3A4152] group-hover:w-6 group-hover:bg-[#6B7280]"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
