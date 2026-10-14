"use client";

import React from "react";
import { Lang } from "@/data/catalog";
import { Globe } from "lucide-react";

interface LanguageToggleProps {
  currentLang: Lang;
  onChange: (lang: Lang) => void;
}

export function LanguageToggle({ currentLang, onChange }: LanguageToggleProps) {
  const langs: { code: Lang; label: string }[] = [
    { code: "vi", label: "VN Tiếng Việt" },
    { code: "en", label: "EN English" },
  ];

  return (
    <div className="inline-flex items-center gap-1 rounded-lg bg-slate-800/90 p-1 border border-slate-700">
      <Globe className="w-3.5 h-3.5 text-sky-400 ml-1.5 mr-0.5" />
      {langs.map((item) => {
        const active = currentLang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => onChange(item.code)}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
              active
                ? "bg-sky-600 text-white shadow-sm"
                : "text-slate-300 hover:text-white hover:bg-slate-700/60"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}