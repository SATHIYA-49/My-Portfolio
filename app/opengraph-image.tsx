import { ImageResponse } from "next/og";

export const alt =
  "Sathiya Vasudevan — M.Sc. Data Science Student and Data Enthusiast";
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
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #ebf5da 0%, #d9ecb7 100%)",
          color: "#27311e",
          fontFamily: "Arial, sans-serif",
          padding: 46,
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -190,
            width: 610,
            height: 610,
            border: "1px solid rgba(106, 138, 49, 0.18)",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -20,
            top: -90,
            width: 440,
            height: 440,
            border: "1px solid rgba(106, 138, 49, 0.14)",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "48px 56px",
            border: "1px solid rgba(106, 138, 49, 0.22)",
            borderRadius: 28,
            background: "rgba(255, 255, 255, 0.58)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 56,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 16,
                background: "#6a8a31",
                color: "#ffffff",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              SV
            </div>
            <div
              style={{
                color: "#6a8a31",
                fontSize: 19,
                fontWeight: 700,
                letterSpacing: "0.16em",
              }}
            >
              DATA SCIENCE PORTFOLIO
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: "-0.045em" }}>
              Sathiya Vasudevan
            </div>
            <div style={{ color: "#526044", fontSize: 31, fontWeight: 600 }}>
              M.Sc. Data Science Student &amp; Data Enthusiast
            </div>
            <div style={{ color: "#526044", fontSize: 23, marginTop: 8 }}>
              Turning raw data into actionable insights through analytics and visualization.
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#6a8a31",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            PYTHON <span style={{ color: "#afca81" }}>·</span> SQL
            <span style={{ color: "#afca81" }}>·</span> POWER BI
            <span style={{ color: "#afca81" }}>·</span> DATA ANALYTICS
          </div>
        </div>
      </div>
    ),
    size,
  );
}
