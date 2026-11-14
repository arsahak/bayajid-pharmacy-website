"use server";

const API_BASE = (
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "https://genflyo-pos-system-backend.vercel.app"
).replace(/\/+$/, "");
const BASE_URL = `${API_BASE}/api/web-orders`;
const OTP_URL = `${API_BASE}/api/otp`;

export interface OrderItemInput {
  productId?: string;
  name: string;
  price: number;
  quantity: number;
}

export interface PlaceOrderInput {
  name: string;
  phone: string;
  address: string;
  items: OrderItemInput[];
  verificationToken: string;
}

export interface WebOrder {
  _id: string;
  orderNo: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: (OrderItemInput & { subtotal: number })[];
  subtotal: number;
  discountTotal: number;
  total: number;
  status: "pending" | "confirmed" | "processing" | "completed" | "cancelled";
  createdAt: string;
}

export async function placeOrder(
  input: PlaceOrderInput
): Promise<{ success: boolean; order?: WebOrder; accessToken?: string; error?: string }> {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    const data = await res.json();
    if (!res.ok) {
      return { success: false, error: data.message || "Failed to place order" };
    }

    return { success: true, order: data.order, accessToken: data.accessToken };
  } catch {
    return { success: false, error: "Network error. Please try again." };
  }
}

export async function getMyOrders(
  token: string
): Promise<{ success: boolean; orders?: WebOrder[]; error?: string }> {
  try {
    const res = await fetch(`${BASE_URL}/my`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });

    const data = await res.json();
    if (!res.ok) {
      return { success: false, error: data.message || "Failed to load orders" };
    }

    return { success: true, orders: data.orders };
  } catch {
    return { success: false, error: "Network error. Please try again." };
  }
}

export async function requestOrderToken(
  phone: string,
  verificationToken: string
): Promise<{ success: boolean; accessToken?: string; error?: string }> {
  try {
    const res = await fetch(`${BASE_URL}/auth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, verificationToken }),
    });

    const data = await res.json();
    if (!res.ok) {
      return { success: false, error: data.message || "No account found for this phone number" };
    }

    return { success: true, accessToken: data.accessToken };
  } catch {
    return { success: false, error: "Network error. Please try again." };
  }
}

export async function requestOtp(
  phone: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch(`${OTP_URL}/request`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone }),
    });

    const data = await res.json();
    if (!res.ok) {
      return { success: false, error: data.message || "Failed to send verification code" };
    }

    return { success: true };
  } catch {
    return { success: false, error: "Network error. Please try again." };
  }
}

export async function verifyOtpCode(
  phone: string,
  code: string
): Promise<{ success: boolean; verificationToken?: string; error?: string }> {
  try {
    const res = await fetch(`${OTP_URL}/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, code }),
    });

    const data = await res.json();
    if (!res.ok) {
      return { success: false, error: data.message || "Incorrect code" };
    }

    return { success: true, verificationToken: data.verificationToken };
  } catch {
    return { success: false, error: "Network error. Please try again." };
  }
}
