"use client";

import { Cross, MapPin, Clock, Phone, AlertTriangle } from "lucide-react";
import { PHARMACY, NAV_ITEMS } from "@/lib/pharmacy";
import { useTranslation } from "@/lib/useTranslation";

export function Footer() {
  const { tr } = useTranslation();

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 border-t border-gray-800 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center">
                <Cross className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-bold text-white text-base">{tr("brandShort")}</div>
                <div className="text-xs text-gray-400">{tr("brandTagline")}</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">{tr("footerDesc")}</p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">{tr("footerQuickLinks")}</h3>
            <ul className="space-y-2 text-sm">
              {NAV_ITEMS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-green-400 transition-colors">
                    {tr(link.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">{tr("footerVisit")}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                <span>{PHARMACY.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-green-400 shrink-0" />
                <span>
                  {PHARMACY.hours} ({PHARMACY.hoursNote})
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">{tr("footerContact")}</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${PHARMACY.phoneTel}`}
                  className="flex items-center gap-2.5 text-green-400 hover:text-green-300 font-medium"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  {PHARMACY.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-amber-400/90">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  <span className="font-medium text-amber-300">{tr("emergency")}:</span>
                  <br />
                  <a href={`tel:${PHARMACY.phoneTel}`} className="hover:underline">
                    {PHARMACY.phone}
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} {tr("brandFull")}. {tr("footerRights")}
          </p>
          <p>{tr("poweredBy")}</p>
        </div>
      </div>
    </footer>
  );
}

