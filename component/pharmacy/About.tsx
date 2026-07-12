"use client";

import { Heart, Users, Award, ShieldCheck } from "lucide-react";
import { useTranslation } from "@/lib/useTranslation";
import type { TranslationKey } from "@/lib/translations";

const POINTS: { icon: typeof Heart; titleKey: TranslationKey; textKey: TranslationKey }[] = [
  { icon: Heart, titleKey: "about1Title", textKey: "about1Text" },
  { icon: Users, titleKey: "about2Title", textKey: "about2Text" },
  { icon: Award, titleKey: "about3Title", textKey: "about3Text" },
  { icon: ShieldCheck, titleKey: "about4Title", textKey: "about4Text" },
];

export function About() {
  const { tr } = useTranslation();

  return (
    <section id="about" className="py-16 sm:py-20 bg-white dark:bg-zinc-950 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold text-green-600 dark:text-green-400 uppercase tracking-wider">
            {tr("aboutLabel")}
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-zinc-50">
            {tr("aboutTitle")}
          </h2>
          <p className="mt-4 text-gray-600 dark:text-zinc-400 leading-relaxed">{tr("aboutDesc")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {POINTS.map(({ icon: Icon, titleKey, textKey }) => (
            <div
              key={titleKey}
              className="rounded-2xl border border-gray-100 dark:border-zinc-800 bg-gray-50/80 dark:bg-zinc-900/50 p-6 hover:border-green-200 dark:hover:border-green-800 hover:shadow-md transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-green-100 dark:bg-green-900/40 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-green-700 dark:text-green-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-zinc-100 mb-2">{tr(titleKey)}</h3>
              <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">{tr(textKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


