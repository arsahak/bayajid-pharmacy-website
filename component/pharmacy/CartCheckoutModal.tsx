"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  X,
  Phone,
  User,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { useCart } from "@/lib/CartContext";
import { useTranslation } from "@/lib/useTranslation";
import { placeOrder, requestOtp, verifyOtpCode } from "@/app/actions/orders";
import { storeToken } from "@/lib/customerAuth";

type Step = "details" | "otp" | "success";

export function CartCheckoutModal() {
  const { tr } = useTranslation();
  const { items, isCheckoutOpen, closeCheckout, clearCart } = useCart();

  const [step, setStep] = useState<Step>("details");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [errors, setErrors] = useState<{ name?: string; mobile?: string; address?: string }>({});
  const [otpInput, setOtpInput] = useState("");
  const [otpError, setOtpError] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCheckout();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isCheckoutOpen, closeCheckout]);

  // Reset the whole flow whenever the modal is closed
  useEffect(() => {
    if (!isCheckoutOpen) {
      setStep("details");
      setName("");
      setMobile("");
      setAddress("");
      setErrors({});
      setOtpInput("");
      setOtpError("");
      setIsSendingOtp(false);
      setIsPlacingOrder(false);
    }
  }, [isCheckoutOpen]);

  if (!isCheckoutOpen) return null;

  const validateDetails = () => {
    const newErrors: typeof errors = {};
    if (!name.trim()) newErrors.name = tr("nameRequired");
    if (!mobile.trim() || mobile.replace(/\D/g, "").length < 10) newErrors.mobile = tr("mobileRequired");
    if (!address.trim()) newErrors.address = tr("addressRequired");
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const sendOtp = async () => {
    setIsSendingOtp(true);
    const result = await requestOtp(mobile.trim());
    setIsSendingOtp(false);
    return result;
  };

  const handleDetailsSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateDetails()) return;
    setOtpInput("");
    const result = await sendOtp();
    if (result.success) {
      setStep("otp");
    } else {
      setErrors((prev) => ({ ...prev, mobile: result.error }));
    }
  };

  const handleResendOtp = async () => {
    setOtpInput("");
    setOtpError("");
    const result = await sendOtp();
    if (!result.success) {
      setOtpError(result.error || tr("invalidOtp"));
    }
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();

    setIsPlacingOrder(true);

    const verifyResult = await verifyOtpCode(mobile.trim(), otpInput.trim());
    if (!verifyResult.success || !verifyResult.verificationToken) {
      setOtpError(verifyResult.error || tr("invalidOtp"));
      setIsPlacingOrder(false);
      return;
    }

    const result = await placeOrder({
      name: name.trim(),
      phone: mobile.trim(),
      address: address.trim(),
      verificationToken: verifyResult.verificationToken,
      items: items.map((item) => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
    });
    setIsPlacingOrder(false);

    if (!result.success) {
      setOtpError(result.error || tr("invalidOtp"));
      return;
    }

    if (result.accessToken) {
      storeToken(result.accessToken);
    }

    setStep("success");
  };

  const handleDone = () => {
    clearCart();
    closeCheckout();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={step === "success" ? undefined : closeCheckout}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal
        aria-label={tr("checkoutTitle")}
        className="relative w-full sm:max-w-md max-h-[90vh] overflow-y-auto bg-white dark:bg-zinc-900 rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-zinc-800 shrink-0">
          <h2 className="text-lg font-bold text-gray-900 dark:text-zinc-50 flex items-center gap-2">
            {step === "details" && tr("checkoutTitle")}
            {step === "otp" && (
              <>
                <button
                  type="button"
                  onClick={() => setStep("details")}
                  className="p-1 -ml-1 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-800"
                  aria-label={tr("back")}
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                {tr("verifyMobile")}
              </>
            )}
            {step === "success" && tr("orderPlaced")}
          </h2>
          {step !== "success" && (
            <button
              type="button"
              onClick={closeCheckout}
              className="p-2 rounded-full bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-600 dark:text-zinc-300 transition-colors"
              aria-label={tr("close")}
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {step === "details" && (
          <form onSubmit={handleDetailsSubmit} className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1">
                {tr("fullName")}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border bg-white dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 ${
                    errors.name
                      ? "border-red-400 focus:ring-red-400"
                      : "border-gray-200 dark:border-zinc-700 focus:ring-green-500"
                  }`}
                  placeholder={tr("fullName")}
                />
              </div>
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1">
                {tr("mobileNumber")}
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className={`w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border bg-white dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 ${
                    errors.mobile
                      ? "border-red-400 focus:ring-red-400"
                      : "border-gray-200 dark:border-zinc-700 focus:ring-green-500"
                  }`}
                  placeholder="01XXXXXXXXX"
                />
              </div>
              {errors.mobile && <p className="mt-1 text-xs text-red-500">{errors.mobile}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1">
                {tr("deliveryAddress")}
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={2}
                  className={`w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border bg-white dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 resize-none ${
                    errors.address
                      ? "border-red-400 focus:ring-red-400"
                      : "border-gray-200 dark:border-zinc-700 focus:ring-green-500"
                  }`}
                  placeholder={tr("deliveryAddress")}
                />
              </div>
              {errors.address && <p className="mt-1 text-xs text-red-500">{errors.address}</p>}
            </div>

            <button
              type="submit"
              disabled={isSendingOtp}
              className="w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSendingOtp && (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden />
              )}
              {tr("confirmOrder")}
            </button>
          </form>
        )}

        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="flex-1 flex flex-col px-5 py-6">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-14 h-14 rounded-full bg-green-50 dark:bg-green-950/50 flex items-center justify-center mb-3">
                <ShieldCheck className="w-7 h-7 text-green-600 dark:text-green-400" />
              </div>
              <p className="text-sm text-gray-600 dark:text-zinc-400">
                {tr("otpSentTo")} <span className="font-semibold text-gray-900 dark:text-zinc-100">{mobile}</span>
              </p>
            </div>

            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={otpInput}
              onChange={(e) => {
                setOtpInput(e.target.value.replace(/\D/g, ""));
                setOtpError("");
              }}
              placeholder={tr("enterOtp")}
              className={`w-full text-center tracking-[0.5em] text-xl font-bold py-3 rounded-xl border bg-white dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 ${
                otpError
                  ? "border-red-400 focus:ring-red-400"
                  : "border-gray-200 dark:border-zinc-700 focus:ring-green-500"
              }`}
            />
            {otpError && <p className="mt-2 text-xs text-red-500 text-center">{otpError}</p>}

            <button
              type="button"
              onClick={handleResendOtp}
              disabled={isSendingOtp}
              className="mt-3 text-xs font-medium text-green-600 dark:text-green-400 hover:underline self-center disabled:opacity-50"
            >
              {tr("resendCode")}
            </button>

            <button
              type="submit"
              disabled={otpInput.length !== 4 || isPlacingOrder}
              className="mt-6 w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isPlacingOrder && (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden />
              )}
              {tr("verifyAndOrder")}
            </button>
          </form>
        )}

        {step === "success" && (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-10">
            <div className="w-16 h-16 rounded-full bg-green-50 dark:bg-green-950/50 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-9 h-9 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-zinc-50">{tr("orderPlaced")}</h3>
            <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1 max-w-xs">
              {tr("orderPlacedDesc")}
            </p>
            <button
              type="button"
              onClick={handleDone}
              className="mt-6 w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition-colors"
            >
              {tr("done")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
