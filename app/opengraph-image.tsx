import { ImageResponse } from "next/og";
import { PHARMACY } from "@/lib/pharmacy";

export const alt = "Bayajid Pharmacy & Surgical | Birganj, Dinajpur | bayajid.com";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #15803d 0%, #16a34a 40%, #0d9488 100%)",
          fontFamily: "system-ui, sans-serif",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 18,
                background: "rgba(255,255,255,0.2)",
                border: "2px solid rgba(255,255,255,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 40,
                fontWeight: 700,
              }}
            >
              +
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
                Bayajid Pharmacy
              </span>
              <span style={{ fontSize: 26, fontWeight: 600, opacity: 0.9, marginTop: 4 }}>
                & Surgical
              </span>
            </div>
          </div>
          <div
            style={{
              padding: "12px 22px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.3)",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            2,100+ Products
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 920 }}>
          <p
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              fontWeight: 500,
              opacity: 0.95,
              margin: 0,
            }}
          >
            Trusted pharmacy in Birganj, Dinajpur — bayajid.com. Medicines, syrups &
            surgical supplies.
          </p>
          <div style={{ display: "flex", gap: 14 }}>
            {["Medicines", "Surgical", "Licensed"].map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.25)",
                  fontSize: 20,
                  fontWeight: 600,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: 24,
            borderTop: "2px solid rgba(255,255,255,0.2)",
          }}
        >
          <span style={{ fontSize: 24, fontWeight: 600 }}>{PHARMACY.address.full}</span>
          <span style={{ fontSize: 24, fontWeight: 700 }}>{PHARMACY.phone}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}


