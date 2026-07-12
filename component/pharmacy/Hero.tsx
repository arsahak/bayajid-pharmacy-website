"use client";

import {
  Shield,
  Pill,
  Stethoscope,
  Phone,
  AlertTriangle,
  Cross,
  Syringe,
  HeartPulse,
  Bandage,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PHARMACY } from "@/lib/pharmacy";
import { useTranslation } from "@/lib/useTranslation";

export function Hero() {
  const { tr } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-700 via-green-600 to-teal-600 text-white">
      <div
        className="absolute inset-0 opacity-[0.07] hero-cross-pattern"
        aria-hidden
      />
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" aria-hidden />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" aria-hidden />

      <FloatingIcon icon={Pill} className="top-[18%] left-[8%] w-8 h-8 opacity-20" delay="0s" />
      <FloatingIcon icon={Syringe} className="top-[30%] right-[12%] w-7 h-7 opacity-15 hidden sm:block" delay="1s" />
      <FloatingIcon icon={HeartPulse} className="bottom-[25%] left-[15%] w-9 h-9 opacity-15 hidden md:block" delay="2s" />
      <FloatingIcon icon={Bandage} className="bottom-[20%] right-[8%] w-8 h-8 opacity-20" delay="0.5s" />

      <div className="relative max-w-7xl mx-auto px-4 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium backdrop-blur-sm border border-white/20 mb-5">
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              {tr("heroBadge")}
            </span>

            <div className="flex items-start gap-4 mb-4">
              <div className="hidden sm:flex w-14 h-14 shrink-0 rounded-2xl bg-white/20 backdrop-blur-md border border-white/25 items-center justify-center shadow-lg">
                <Cross className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                  {tr("brandShort")}
                  <span className="block text-green-100 text-2xl sm:text-3xl font-semibold mt-1">
                    {tr("brandTagline")}
                  </span>
                </h1>
              </div>
            </div>

            <p className="text-green-50/90 text-base sm:text-lg leading-relaxed">
              {tr("heroSubtitle")}
            </p>

            <p className="mt-3 flex items-center gap-2 text-sm text-green-100/80">
              <MapPin className="w-4 h-4 shrink-0" />
              {PHARMACY.address.full}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {/* <a
                href="#products"
                className="inline-flex items-center gap-2 bg-white text-green-800 font-semibold px-5 py-2.5 rounded-xl hover:bg-green-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <Pill className="w-4 h-4" />
                {tr("browseProducts")}
              </a> */}
              {/* <a
                href={`tel:${PHARMACY.phoneTel}`}
                className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <AlertTriangle className="w-4 h-4" />
                {tr("emergencyCall")}
              </a> */}
              {/* <a
                href={`tel:${PHARMACY.phoneTel}`}
                className="inline-flex items-center gap-2 bg-white/15 border border-white/30 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-white/25 transition-colors"
              >
                <Phone className="w-4 h-4" />
                {PHARMACY.phone}
              </a> */}
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Feature icon={Pill} label={tr("heroFeature1")} />
              <Feature icon={Stethoscope} label={tr("heroFeature2")} />
              <Feature icon={Shield} label={tr("heroFeature3")} />
            </div>
          </div>

          <HeroVisual tr={tr} />
        </div>
      </div>
    </section>
  );
}

function HeroVisual({ tr }: { tr: (key: import("@/lib/translations").TranslationKey) => string }) {
  const orbit = [
    { Icon: Pill, style: { left: "50%", top: "6%", transform: "translate(-50%, 0)" } },
    { Icon: Syringe, style: { right: "4%", top: "38%" } },
    { Icon: HeartPulse, style: { right: "12%", bottom: "8%" } },
    { Icon: Bandage, style: { left: "8%", bottom: "12%" } },
    { Icon: Stethoscope, style: { left: "2%", top: "36%" } },
  ];

  return (
    <div className="relative flex items-center justify-center min-h-[280px] sm:min-h-[320px] lg:min-h-[380px]">
      <div
        className="absolute w-[min(100%,300px)] aspect-square rounded-full border border-white/15 border-dashed hero-spin-slow"
        aria-hidden
      />

      {orbit.map(({ Icon, style }, i) => (
        <div
          key={i}
          className="absolute w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/20 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-lg hero-float"
          style={{ ...style, animationDelay: `${i * 0.35}s` }}
        >
          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2} />
        </div>
      ))}

      <div className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/25 shadow-2xl flex flex-col items-center justify-center gap-3 hero-float-center">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-white to-green-100 flex items-center justify-center shadow-inner">
          <Cross className="w-11 h-11 sm:w-14 sm:h-14 text-green-700" strokeWidth={2.5} />
        </div>
        <div className="text-center px-3">
          <p className="text-xs font-semibold text-white/90">Bayajid</p>
          <p className="text-[10px] text-green-100/80">{tr("brandTagline")}</p>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-wrap justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/20 text-xs font-medium">
          <Shield className="w-3.5 h-3.5" />
          {tr("heroFeature3")}
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/20 text-xs font-medium">
          <Pill className="w-3.5 h-3.5" />
          {tr("heroFeature1")}
        </span>
      </div>
    </div>
  );
}

function Feature({ icon: Icon, label }: { icon: typeof Pill; label: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm border border-white/15 hover:bg-white/15 transition-colors">
      <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-green-100" />
      </div>
      <span className="text-sm font-medium leading-snug">{label}</span>
    </div>
  );
}

function FloatingIcon({
  icon: Icon,
  className,
  delay,
}: {
  icon: typeof Pill;
  className?: string;
  delay?: string;
}) {
  return (
    <Icon
      className={`absolute text-white pointer-events-none hero-float ${className ?? ""}`}
      style={{ animationDelay: delay }}
      aria-hidden
    />
  );
}



