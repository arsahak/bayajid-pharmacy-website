"use client";

import { MapPin, Phone, Clock, AlertTriangle, MessageCircle } from "lucide-react";
import { PHARMACY } from "@/lib/pharmacy";
import { useTranslation } from "@/lib/useTranslation";

export function Contact() {
  const { tr } = useTranslation();

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white dark:bg-zinc-950 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold text-green-600 dark:text-green-400 uppercase tracking-wider">
            {tr("contactLabel")}
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-zinc-50">
            {tr("contactTitle")}
          </h2>
          <p className="mt-4 text-gray-600 dark:text-zinc-400 leading-relaxed">{tr("contactDesc")}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="lg:col-span-2 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 p-6 sm:p-8 text-white shadow-lg shadow-red-200 dark:shadow-red-900/30">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-red-100 text-sm font-medium uppercase tracking-wider">
                    {tr("emergencyContact")}
                  </p>
                  <p className="text-xl sm:text-2xl font-bold mt-1">{PHARMACY.phone}</p>
                  <p className="text-red-100 text-sm mt-1">{tr("emergencyDesc")}</p>
                </div>
              </div>
              <a
                href={`tel:${PHARMACY.phoneTel}`}
                className="inline-flex items-center justify-center gap-2 bg-white text-red-700 font-semibold px-6 py-3 rounded-xl hover:bg-red-50 transition-colors shrink-0"
              >
                <Phone className="w-5 h-5" />
                {tr("callNow")}
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 p-6 sm:p-8 space-y-6">
            <ContactRow
              icon={MapPin}
              title={tr("address")}
              content={PHARMACY.address.full}
            />
            <ContactRow
              icon={Phone}
              title={tr("phone")}
              content={
                <a
                  href={`tel:${PHARMACY.phoneTel}`}
                  className="text-green-700 dark:text-green-400 font-semibold hover:underline text-lg"
                >
                  {PHARMACY.phone}
                </a>
              }
            />
            <ContactRow
              icon={Clock}
              title={tr("openingHours")}
              content={
                <>
                  <span className="font-medium text-gray-900 dark:text-zinc-100">{PHARMACY.hours}</span>
                  <span className="text-gray-500 dark:text-zinc-400"> ({PHARMACY.hoursNote})</span>
                </>
              }
            />
            <a
              href={`https://wa.me/${PHARMACY.phoneTel.replace("+", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              {tr("whatsapp")}
            </a>
          </div>

          <div className="rounded-2xl border border-gray-100 dark:border-zinc-800 overflow-hidden bg-gray-100 dark:bg-zinc-900 min-h-[280px] flex flex-col">
            <div className="flex-1 flex items-center justify-center p-8 text-center bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-950/30 dark:to-teal-950/30">
              <div>
                <MapPin className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <p className="font-semibold text-gray-800 dark:text-zinc-100">{tr("brandFull")}</p>
                <p className="text-sm text-gray-600 dark:text-zinc-400 mt-2">{PHARMACY.address.full}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PHARMACY.address.mapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-sm font-medium text-green-700 dark:text-green-400 hover:underline"
                >
                  {tr("openMaps")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  title,
  content,
}: {
  icon: typeof MapPin;
  title: string;
  content: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/40 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-green-700 dark:text-green-400" />
      </div>
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{title}</p>
        <div className="mt-1 text-gray-700 dark:text-zinc-300">{content}</div>
      </div>
    </div>
  );
}

