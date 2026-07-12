"use client";

import { Pill, Syringe, Stethoscope, Bandage, Baby, Thermometer } from "lucide-react";
import { useTranslation } from "@/lib/useTranslation";
import type { TranslationKey } from "@/lib/translations";

const SERVICES: { icon: typeof Pill; titleKey: TranslationKey; textKey: TranslationKey }[] = [
  { icon: Pill, titleKey: "service1Title", textKey: "service1Text" },
  { icon: Syringe, titleKey: "service2Title", textKey: "service2Text" },
  { icon: Stethoscope, titleKey: "service3Title", textKey: "service3Text" },
  { icon: Bandage, titleKey: "service4Title", textKey: "service4Text" },
  { icon: Baby, titleKey: "service5Title", textKey: "service5Text" },
  { icon: Thermometer, titleKey: "service6Title", textKey: "service6Text" },
];

export function Services() {
  const { tr } = useTranslation();

  return (
    <section id="services" className="py-16 sm:py-20 bg-gray-50 dark:bg-zinc-900 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold text-green-600 dark:text-green-400 uppercase tracking-wider">
            {tr("servicesLabel")}
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-zinc-50">
            {tr("servicesTitle")}
          </h2>
          <p className="mt-4 text-gray-600 dark:text-zinc-400 leading-relaxed">{tr("servicesDesc")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(({ icon: Icon, titleKey, textKey }) => (
            <div
              key={titleKey}
              className="group rounded-2xl bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 p-6 shadow-sm hover:shadow-lg hover:border-green-200 dark:hover:border-green-800 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Icon className="w-6 h-6 text-white" />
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



