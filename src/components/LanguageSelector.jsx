"use client";

import { useState, useEffect } from "react";
import { Globe } from "lucide-react";

export default function LanguageSelector() {
  const [language, setLanguage] = useState("te");
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedLanguage = localStorage.getItem("app-language") || "te";
    setLanguage(savedLanguage);
  }, []);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    localStorage.setItem("app-language", lang);
    setIsOpen(false);
    window.dispatchEvent(new Event("languageChange"));
  };

  if (!mounted) {
    return (
      <div className="relative">
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20">
          <Globe className="w-4 h-4" />
          <span className="text-sm font-medium">తెలుగు</span>
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 dark:bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
      >
        <Globe className="w-4 h-4 text-white" />
        <span className="text-sm font-medium text-white">
          {language === "te" ? "తెలుగు" : "English"}
        </span>
        <svg
          className={`w-4 h-4 text-white transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden z-50">
            <button
              onClick={() => handleLanguageChange("te")}
              className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                language === "te"
                  ? "bg-cyan-50 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400 font-semibold"
                  : "text-slate-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700"
              }`}
            >
              తెలుగు (Telugu)
            </button>
            <button
              onClick={() => handleLanguageChange("en")}
              className={`w-full px-4 py-2.5 text-left text-sm transition-colors ${
                language === "en"
                  ? "bg-cyan-50 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400 font-semibold"
                  : "text-slate-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700"
              }`}
            >
              English
            </button>
          </div>
        </>
      )}
    </div>
  );
}
