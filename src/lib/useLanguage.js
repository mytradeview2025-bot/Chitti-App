"use client";

import { useState, useEffect } from "react";
import { translations } from "./translations";

export function useLanguage() {
  const [language, setLanguage] = useState("te"); // Default to Telugu
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedLanguage = localStorage.getItem("app-language") || "te";
    setLanguage(savedLanguage);

    // Listen for language changes from other components
    const handleLanguageChange = () => {
      const newLanguage = localStorage.getItem("app-language") || "te";
      setLanguage(newLanguage);
    };

    window.addEventListener("languageChange", handleLanguageChange);
    return () =>
      window.removeEventListener("languageChange", handleLanguageChange);
  }, []);

  const toggleLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem("app-language", lang);
    // Dispatch custom event for other components to listen
    window.dispatchEvent(new Event("languageChange"));
  };

  const t = (key) => {
    return translations[key]?.[language] || translations[key]?.te || key;
  };

  return { language, toggleLanguage, mounted, t };
}
