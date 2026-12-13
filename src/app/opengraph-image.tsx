import { ImageResponse } from "next/og";

export const alt = "Rahul Manchodi — React Native & Frontend Developer";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px",
          background: "linear-gradient(135deg, #090e13 0%, #111922 55%, #164e63 100%)",
          color: "#ecfeff",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: "#0891b2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 800,
                color: "#ffffff",
              }}
            >
              RM
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span style={{ fontSize: "22px", fontWeight: 700, color: "#f8fafc" }}>
                Rahul Manchodi
              </span>
              <span style={{ fontSize: "16px", color: "#94a3b8" }}>
                Hyderabad, India · ~2 Years Experience
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 18px",
              borderRadius: "999px",
              background: "rgba(34, 211, 238, 0.16)",
              border: "1px solid rgba(34, 211, 238, 0.4)",
              fontSize: "16px",
              fontWeight: 700,
              color: "#67e8f9",
            }}
          >
            MOBILE &amp; WEB ENGINEERING
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <span
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-1.5px",
              color: "#ffffff",
            }}
          >
            React Native &amp; Frontend Developer
          </span>
          <span
            style={{
              fontSize: "26px",
              color: "#cbd5e1",
              lineHeight: 1.4,
            }}
          >
            React Native CLI · React.js · Next.js · TypeScript · Redux Toolkit · GraphQL
          </span>
        </div>

        {/* Bottom Stats Strip */}
        <div
          style={{
            display: "flex",
            gap: "24px",
          }}
        >
          {[
            { value: "3 Apps", label: "Live on Google Play" },
            { value: "50,000+", label: "Virtualized Records" },
            { value: "2–5 sec", label: "HLS Video Startup" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                padding: "20px 24px",
                borderRadius: "18px",
                background: "rgba(17, 25, 34, 0.9)",
                border: "1px solid #203040",
              }}
            >
              <span style={{ fontSize: "28px", fontWeight: 800, color: "#67e8f9" }}>
                {stat.value}
              </span>
              <span style={{ fontSize: "17px", color: "#cbd5e1", marginTop: "4px" }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
