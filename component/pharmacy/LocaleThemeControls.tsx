"use client";

import { Moon, Sun, Languages } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";
import { useTranslation } from "@/lib/useTranslation";
import type { Lang } from "@/lib/translations";

export function LocaleThemeControls({ compact }: { compact?: boolean }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const { lang, setLanguage, tr } = useTranslation();

  const toggleLang = () => {
    const next: Lang = lang === "bn" ? "en" : "bn";
    setLanguage(next);
  };

  if (!mounted) {
    return (
      <div className="flex items-center gap-1.5">
        <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-zinc-800 animate-pulse" />
        <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-zinc-800 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={toggleLang}
        className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 border border-gray-200 dark:border-zinc-700 transition-colors"
        aria-label={lang === "bn" ? "Switch to English" : "বাংলায় দেখুন"}
        title={lang === "bn" ? tr("langEn") : tr("langBn")}
      >
        <Languages className="w-4 h-4 shrink-0" />
        <span className={compact ? "hidden sm:inline" : ""}>
          {lang === "bn" ? "EN" : "বাং"}
        </span>
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        className="p-2 rounded-lg text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 border border-gray-200 dark:border-zinc-700 transition-colors"
        aria-label={theme === "dark" ? tr("themeLight") : tr("themeDark")}
        title={theme === "dark" ? tr("themeLight") : tr("themeDark")}
      >
        {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>
    </div>
  );
}




