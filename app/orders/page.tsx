"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Package, Phone, ShieldCheck, ArrowLeft } from "lucide-react";
import { getMyOrders, requestOrderToken, requestOtp, verifyOtpCode, type WebOrder } from "@/app/actions/orders";
import { getStoredToken, storeToken, clearStoredToken } from "@/lib/customerAuth";
import { useTranslation } from "@/lib/useTranslation";
import { Navbar } from "@/component/pharmacy/Navbar";
import { Footer } from "@/component/pharmacy/Footer";

type RecoveryStep = "phone" | "otp";

const STATUS_STYLES: Record<string, string> = {
  pending:
    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900",
  confirmed:
    "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-900",
  processing:
    "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-900",
  completed:
    "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/40 dark:text-green-400 dark:border-green-900",
  cancelled:
    "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-900",
};

export default function OrdersPage() {
  const { tr } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<WebOrder[]>([]);
  const [needsRecovery, setNeedsRecovery] = useState(false);

  const [recoveryStep, setRecoveryStep] = useState<RecoveryStep>("phone");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [otpError, setOtpError] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadOrders = async (token: string) => {
    setLoading(true);
    const result = await getMyOrders(token);
    if (result.success && result.orders) {
      setOrders(result.orders);
      setNeedsRecovery(false);
    } else {
      clearStoredToken();
      setNeedsRecovery(true);
    }
    setLoading(false);
  };

  useEffect(() => {
    const token = getStoredToken();
    if (token) {
      loadOrders(token);
    } else {
      setNeedsRecovery(true);
      setLoading(false);
    }
  }, []);

  const handlePhoneSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      setPhoneError(tr("mobileRequired"));
      return;
    }
    setPhoneError("");
    setOtpInput("");
    setOtpError("");
    setIsSendingOtp(true);
    const result = await requestOtp(phone.trim());
    setIsSendingOtp(false);

    if (!result.success) {
      setPhoneError(result.error || tr("noAccountFound"));
      return;
    }
    setRecoveryStep("otp");
  };

  const handleOtpSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const verifyResult = await verifyOtpCode(phone.trim(), otpInput.trim());
    if (!verifyResult.success || !verifyResult.verificationToken) {
      setOtpError(verifyResult.error || tr("invalidOtp"));
      setIsSubmitting(false);
      return;
    }

    const result = await requestOrderToken(phone.trim(), verifyResult.verificationToken);
    setIsSubmitting(false);

    if (result.success && result.accessToken) {
      storeToken(result.accessToken);
      await loadOrders(result.accessToken);
    } else {
      setOtpError(result.error || tr("noAccountFound"));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-10">
        <div className="flex items-center gap-2 mb-6">
          <Package className="w-6 h-6 text-green-600 dark:text-green-400" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-50">{tr("myOrders")}</h1>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : needsRecovery ? (
          <div className="max-w-sm mx-auto bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl p-6 shadow-sm">
            {recoveryStep === "phone" ? (
              <form onSubmit={handlePhoneSubmit} className="space-y-4">
                <div className="text-center mb-2">
                  <Phone className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 dark:text-zinc-400">{tr("enterPhoneToView")}</p>
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className={`w-full text-center py-2.5 text-sm rounded-lg border bg-white dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 ${
                    phoneError
                      ? "border-red-400 focus:ring-red-400"
                      : "border-gray-200 dark:border-zinc-700 focus:ring-green-500"
                  }`}
                />
                {phoneError && <p className="text-xs text-red-500 text-center">{phoneError}</p>}
                <button
                  type="submit"
                  disabled={isSendingOtp}
                  className="w-full py-2.5 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSendingOtp && (
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden />
                  )}
                  {tr("viewOrders")}
                </button>
              </form>
            ) : (
              <form onSubmit={handleOtpSubmit} className="space-y-4">
                <div className="text-center mb-2">
                  <button
                    type="button"
                    onClick={() => setRecoveryStep("phone")}
                    className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 dark:text-zinc-400 mb-2"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> {tr("back")}
                  </button>
                  <ShieldCheck className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 dark:text-zinc-400">
                    {tr("otpSentTo")}{" "}
                    <span className="font-semibold text-gray-900 dark:text-zinc-100">{phone}</span>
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
                  className={`w-full text-center tracking-[0.5em] text-xl font-bold py-2.5 rounded-lg border bg-white dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 ${
                    otpError
                      ? "border-red-400 focus:ring-red-400"
                      : "border-gray-200 dark:border-zinc-700 focus:ring-green-500"
                  }`}
                />
                {otpError && <p className="text-xs text-red-500 text-center">{otpError}</p>}
                <button
                  type="submit"
                  disabled={otpInput.length !== 4 || isSubmitting}
                  className="w-full py-2.5 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {tr("viewOrders")}
                </button>
              </form>
            )}
          </div>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20">
            <Package className="w-14 h-14 text-gray-300 dark:text-zinc-600 mb-4" />
            <h3 className="text-base font-semibold text-gray-700 dark:text-zinc-200">{tr("noOrdersYet")}</h3>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-gray-900 dark:text-zinc-50">#{order.orderNo}</span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${
                      STATUS_STYLES[order.status] || STATUS_STYLES.pending
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-zinc-400 mb-3">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
                <div className="space-y-1 mb-3">
                  {order.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between text-sm text-gray-700 dark:text-zinc-300"
                    >
                      <span>
                        {item.name} x{item.quantity}
                      </span>
                      <span>৳{item.subtotal.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-50 dark:border-zinc-800">
                  <span className="text-sm font-semibold text-gray-500 dark:text-zinc-400">
                    {tr("cartSubtotal")}
                  </span>
                  <span className="text-sm font-bold text-green-700 dark:text-green-400">
                    ৳{order.total.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
